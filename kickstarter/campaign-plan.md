# Weji — Kickstarter Campaign Plan

> Plan to launch **Weji: The Emoji Spirit Board** on Kickstarter in **late
> summer 2027**, timed so boards arrive before Halloween. Synced to the
> December 2026 campaign brief. **Costs and prices are estimates, not supplier
> quotes, unless a source is named** — get three engraving quotes on the real
> file before locking prices.

Playable web demo (and the pre-launch email capture): **https://aileron.games/weji**
Physical product page: **https://wejiboard.com** (separate site)

---

## 1. The pitch

> **Weji: The Emoji Spirit Board.** A laser-cut wooden spirit board where the
> ghosts answer in emoji instead of letters. Rest your fingertips on the
> walnut planchette, ask out loud, and watch it slide to the answer. Born at
> Global Game Jam, made in Richmond, VA. Try the free digital board, then own
> the real one in time for Halloween.

Position it as a **party game and conversation piece first**, a spirit board
second. Tone: deadpan and playful — "the spirits have feelings; don't ask
boring questions." We make no supernatural claims. Spirits not included.

> **Trademark:** Hasbro owns the **OUIJA** mark (USPTO 0519636). Use "spirit
> board" / "talking board" in the title, headings, and ads — not "Ouija." Have
> counsel review the brand before launch.

## 2. Timeline

| Date (2027) | Milestone |
|---|---|
| **Tue Aug 10, 9 AM ET** | **Campaign launches** (23-day run) |
| **Thu Sep 2** | Campaign ends (before Labor Day); surveys go out |
| Aug–Sep | Production — first batch starts **during** the campaign |
| **Sep 27 – Oct 15** | **US boards ship** — in hand before Halloween (Sun Oct 31) |
| November 2027 | International & Custom Spirit Boards |

Pre-launch runway (from the brief): draft submitted to Kickstarter ~May 25;
pre-launch "coming soon" page live ~Jun 15; list-building Jun 15 – Aug 9
(target **2,500+ leads**); prototype v2 + 3 laser quotes by end of Jan;
photo/video shoot in Feb, video final by Jul 20; pre-order materials + a
20-board pilot in July.

## 3. Funding goal

- **Goal: $6,000** (floor $5,000). Covers a ~150-board minimum run at base
  cost, 15% contingency, ~10% spares, tooling, legal/insurance/admin, and
  Kickstarter + Stripe fees — with ~$1,200 cushion.
- At a ~$50 average pledge that's ~120 backers. A full email list converts at
  ~5–10%; paid leads ~2–3%. **2,500 leads** at a weak 5% ≈ full funding.

**Carried before/around launch, not in the goal (estimates):** final prototype
~$400; photo/video ~$600; pre-launch ads ~$1,700; **plus a $3,000–$5,000 float**
for July materials + the first batch, reimbursed if funded. Without that float,
Halloween delivery is not realistic.

## 4. Reward tiers

Prices from the brief; **finalize after unit-cost quotes** (consider $39 for the
standard board if engraving quotes come in high). Shipping is charged at the end
of the campaign by region; US ships first. Estimated delivery: **Oct 2027** for
US standard/Early Bird/Deluxe/Duo/Coven; **Nov 2027** for international + Custom.

| Tier | Pledge | Limit | What they get |
|---|---:|---|---|
| **Séance Supporter** | $10 | — | Emoji sticker sheet + name in the credits |
| **Early Bird Board** | $29 | first 150 | One board + dark-walnut planchette, earliest price |
| **Weji Board** | $35 | — | Laser-cut birch-plywood board + hand-finished walnut planchette |
| **Deluxe** | $55 | 200 | Stained board + hand-painted planchette, signed & numbered |
| **Séance Duo** | $65 | — | Two boards — one to keep, one to gift |
| **Coven Pack** | $120 | — | Four boards for the coven / game night / shop |
| **Custom Spirit Board** | $85 | 40 | Your own emoji grid — ships **November**, after Halloween |

At **base** cost the $35 board nets ~$11; at **high** engraving cost the
standard/Early Bird tiers lose money. This is why quotes come first.

## 5. Stretch goals (proposals — cost each before posting)

Don't add a stretch that creates **new September manufacturing** (a second grid,
a new planchette, or restaining every board) unless it's already tooled and
timed. Prefer add-ons that ship with the US wave or wait until November.

| Unlock | Goal | Notes |
|---:|---|---|
| $8,000 | Free emoji sticker sheet for every backer | Cheap, ships with the US wave |
| $10,000 | Printed keepsake box | Only if boxes are quoted + ordered in July (100-unit min) |
| $13,000 | Glass-lens planchette upgrade | Risky on schedule unless pre-sourced |
| $16,000 | Reverse second emoji grid | Second engraving pass → November add-on, not the Halloween run |
| $20,000 | Stained finish for all boards | A second-edition idea; don't restain the Halloween run mid-campaign |

## 6. Spec (freeze before the first quote)

Laser-cut, laser-engraved **birch plywood**; **30+ emoji plus YES / NO** (freeze
the exact grid — the digital board also shows GOODBYE); **dark-walnut planchette**,
hand-finished; felt feet; made in Richmond, VA. **Deluxe** = stained board +
hand-painted planchette. Keep this one spec sheet identical across wejiboard.com,
aileron.games/weji, alt text, and captions (the two sites currently disagree).

## 7. Page story, media, FAQ, risks

The brief contains full draft **story copy**, **FAQ**, and **risks & challenges**
sections — reuse them. Hero media: a GIF of the planchette moving, a 60–90s
video, real photos (no renders — Kickstarter bans photorealistic renders in
Hardware/Product Design; use **Games › Tabletop Games**), and a "Weji Sightings"
gallery. Lead the risks section with the honest cash/early-production point:
**US Halloween delivery depends on starting production during the campaign.**

## 8. Pre-launch (what the site does now)

The Weji page is in pre-launch mode and already matches this plan:
- Countdown targets **Aug 10, 2027**; copy is waitlist-only (no "live" claim).
- The **"Haunt my inbox"** form (Netlify Forms, form name `weji-launch`) collects
  launch-notification emails — **export them to a real email tool** for launch /
  72-hour / final-day sends. (Privacy policy updated to disclose this.)

### The three switches in `weji.html`
| Constant | Set it when | Effect |
|---|---|---|
| `LAUNCH_DATE` | now (set to Aug 10, 2027) | Drives the countdown + "goes live" copy |
| `PRELAUNCH_URL` | the Kickstarter "coming soon" page exists | Adds a "Follow on Kickstarter" button |
| `KICKSTARTER_URL` | launch day | Swaps countdown/form → "Back Weji on Kickstarter" |

See `launch-checklist.md` for the step-by-step runbook.
