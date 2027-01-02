# Print masters

Lossless webp, 1024x1280, one per card. These are for the printed deck. The
plates one directory up are the web copies and are lossy webp at quality 88;
these are the same pixels with nothing thrown away.

Both come out of one lossless intermediate inside scripts/import-art.mjs, so
a master is never an upscale or a re-encode of the web plate. A minor is
hue-snapped into its closed palette before either encode, so the master
carries the snapped colour exactly as the deck uses it.

## Why they exist

webp subsamples chroma. On a hard edge between two flat colours it averages
them into a hue belonging to neither, which on a closed-palette minor reads
as off-palette pixels that were never drawn. C12 measures 0.9% off-palette as
drawn and 3.0% through the web encode, and raising the quality does not move
it, so what is left is the format rather than the art. For the screen that
residue does not matter. For a printed card it is the difference between the
palette the deck specifies and the palette the press receives.

## Coverage

30 of 78 cards. Every trump, plus C11, C12, C13, F1, F11, P11, P13 and T6.

The other 48 have no master and cannot get one retroactively: their source
PNGs were generated in earlier sessions and the generator's asset URLs expire
after seven days. They gain a master when they are next re-cut, because the
importer now writes one for every card it imports. F5 is in that group: a
newer cut of it exists but draws seven flasks on a card that takes six, so it
was not imported.

Not referenced by tarot.html, the service worker or the manifest, so none of
this is served to browsers.
