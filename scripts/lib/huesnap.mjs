/* Pull a minor card's stray hues back into its own closed palette.
 *
 * WHY THIS EXISTS. The trumps allow every hue, so they never tested the
 * palette rule; the minors allow exactly two bands - their ground and their
 * one accent - and the generator will not hold that. Measured on C12 across
 * four cuts, with the contract telling it plainly that the grey is neutral
 * and the green is not olive, off-palette came back at 20.4%, 7.5%, 13.7%
 * and 15.4% against a 2% tolerance. The drift is not random: it lands in
 * 45-105 degrees, which is where a green lightened the easy way and a grey
 * mixed toward the accent both end up.
 *
 * WHAT IT DOES. Every chromatic pixel whose hue sits outside the card's
 * bands is moved to the NEAREST band edge, on the circle. Saturation and
 * value are untouched, so the drawing, its modelling and its contours all
 * survive; only the hue moves, and it moves by the smallest amount that puts
 * it back in the palette. On C12 this took off-palette from 15.4% to 0.5%
 * and the before-and-after are hard to tell apart by eye.
 *
 * WHAT IT DOES NOT TOUCH. Pixels below SAT_MIN are left alone. That is the
 * old silver ground, the bole, the off-whites and every near-neutral grey: they
 * carry almost no hue, so snapping them would swing a neutral to a definite
 * colour on the strength of rounding noise. Black and the contour are in the
 * same set and stay exactly as drawn.
 *
 * This is a prepress step, not a licence to stop fixing the contract. A
 * plate that needs a large repaint is still a plate drawn wrong, so the
 * share of pixels moved is returned and the importer reports it.
 */
import { execFileSync } from 'node:child_process';

const SAT_MIN = 0.10;
const MAX = 1 << 28;

/* Distance between two hues, the short way round the circle. */
const arc = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

const inBand = (h, [lo, hi]) => lo <= hi ? h >= lo && h <= hi : h >= lo || h <= hi;

/** Snap `file` in place. Returns the fraction of pixels whose hue moved. */
export function snapToBands(file, bands, satMin = SAT_MIN) {
  if (!bands?.length) return 0;
  const [w, h] = execFileSync('identify', ['-format', '%w %h', file])
    .toString().trim().split(/\s+/).map(Number);
  const buf = execFileSync('convert', [file, '-alpha', 'off', '-depth', '8', 'rgb:-'],
    { maxBuffer: MAX });

  const edges = bands.flat();
  let moved = 0;
  for (let i = 0; i < buf.length; i += 3) {
    const r = buf[i] / 255, g = buf[i + 1] / 255, b = buf[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (mx === 0 || d / mx < satMin) continue;          /* neutral: leave it */

    let hue;
    if (d === 0) continue;
    else if (mx === r) hue = ((g - b) / d * 60 + 360) % 360;
    else if (mx === g) hue = (b - r) / d * 60 + 120;
    else hue = (r - g) / d * 60 + 240;
    if (bands.some(band => inBand(hue, band))) continue;

    let best = edges[0];
    for (const e of edges) if (arc(hue, e) < arc(hue, best)) best = e;

    /* Rebuild at the new hue, keeping saturation and value exactly. */
    const c = d, x = c * (1 - Math.abs((best / 60) % 2 - 1)), m = mx - c;
    const seg = Math.floor(best / 60) % 6;
    const rgb = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][seg];
    buf[i] = Math.round((rgb[0] + m) * 255);
    buf[i + 1] = Math.round((rgb[1] + m) * 255);
    buf[i + 2] = Math.round((rgb[2] + m) * 255);
    moved++;
  }

  execFileSync('convert', ['-size', `${w}x${h}`, '-depth', '8', 'rgb:-', '-quality', '88', file],
    { input: buf, maxBuffer: MAX });
  return moved / (w * h);
}
