# Pun Bearable — Kickstarter Launch Prep

> Internal planning doc. **Not published** on aileron.games (blocked via a `/planning/*` 404 in `netlify.toml`).
> Structured from two source documents: **Crowdfunding Pipeline & Quarterly Schedule** and **Card Deck Art and Printing: Partners, Pricing, Image Models** (prices checked 2026-12-06). Dollar figures are the docs' estimates, not vendor quotes.
> Interactive version: https://claude.ai/artifact/D6PMLMMZjutKmvyh7guMt5

## Snapshot

| | |
|---|---|
| **Slot** | Q1 2028 · Games › Tabletop Games |
| **Launch** | **Tue Feb 29, 2028**, 6 AM PT |
| **Close** | ~Mar 30, 2028 (~30 days) |
| **Funding goal** | **$5,000** (set low to fund fast) |
| **Prep starts** | **Nov 9, 2027** (T‑16 weeks) |
| **Cash to front** | **$1–2K** (proof deck, photo, video, ads) |
| **Card design** | **Text + emoji, Cards-Against-Humanity style** (human-made) |

## 1. Timeline (from the cadence rules)

Rules: launch Tue 6 AM PT · prep 16 wks out · prototype at 11 · photo/video + review at 9 · pre-launch page at 8 · last 2 wks warm-up · run 21–30 days · payout +14 days.

| Date (PT) | Milestone |
|---|---|
| **Nov 9, 2027** (T‑16) | Prep starts: lock rules + card list, confirm count/size, start printer quotes, build the card template |
| Nov–Dec 2027 | Typeset the deck (word + emoji) on the printer template; order a cheap prototype |
| **~Dec 14, 2027** (T‑11) | Prototype in hand (photos, playtests, creator seeding); final colour/stock proof from MPC |
| **~Dec 28, 2027** (T‑9) | Photo & video done; **submit for Kickstarter review** |
| **~Jan 4, 2028** (T‑8) | Pre-launch "notify me" page live; start list-building |
| Feb 15–28, 2028 (T‑2→0) | Warm-up email sequence, creator seeding, final review fixes |
| **Feb 29, 2028** | **Launch** — fund in 48h; first stretch goal on funding |
| ~Mar 30, 2028 | Close (~30 days); then pledge manager |
| ~Apr 13, 2028 (+14d) | Payout starts (+3–14 business days); order the print run |
| Jun 8–30, 2028 | Fulfilment — **use a fulfilment house** (overlaps the Dice campaign) |

## 2. Printing (printing doc's bottom line)

**Prototype cheaply → run the first Kickstarter on MakePlayingCards → factory only past ~1,500 copies.** 54–55-card poker deck + custom tuck.

| Stage | Partner | Price/deck | Notes |
|---|---|---|---|
| Prototype | DriveThruCards | $9.92 | 54 cards + tuck (computed) |
| Prototype | The Game Crafter | $14.82 | black-core 320gsm |
| **Production (1st run)** | **MakePlayingCards** | **$4.85 @500 · $3.75 @1,000** | 55 cards, S30, custom tuck; **no MOQ**; fulfilment from $1/parcel |
| Final proof | MPC | — | match colour/stock to the run |
| Scale >1,500 | WinGo | quote | MOQ 1,000; 35 days after sample |
| Scale | Delano (US) | quote | MOQ 2,000; warehousing included |
| Scale | Panda / LongPack | quote | MOQ 1,500 |
| Scale | Ad Magic / Whatz | quote | MOQ not published |

**Print spec:** MPC poker **63×88 mm**, **⅛″ bleed + ⅛″ safe margin**, 300 dpi → a card with bleed is **825×1125 px** (the size the card backs are already built at). Sample stocks: S30 smooth, M31 linen, A35 thick. Factory market range ~$1.50–3.50/deck at 1,000+ (excl. freight/duties).

## 3. Fulfilment

| Partner | Type | Pricing | Use when |
|---|---|---|---|
| MPC fulfilment | Printer add-on | from $1/parcel + shipping | POD / first MPC run |
| Quartermaster | Crowdfunding 3PL | $10/pallet · 30 free days | factory run → pair with BackerKit |
| Hero Time (CN) | Mfr + 3PL | $1.40–1.60 US/deck | China factory + ship |
| BackerKit | Pledge manager | 2% + 3.5% txn | add-ons & late addresses |

Benchmarks: pick-and-pack $2–4; $15–25 all-in per backer. A fulfilment house is mandatory because Pun fulfilment (Jun 8–30 '28) overlaps the Dice campaign.

## 4. The cards — kept simple (text + emoji)

Every card = **one bold word + one emoji** on a plain card. No illustration. A human typesets the whole deck in an afternoon → AI is nowhere near the "main creative source" line, and the typography is copyrightable.

**How to make the deck**
1. Lock the card template + print spec (MPC poker, 63×88 mm, ⅛″ bleed, 300 dpi).
2. Pick a **print-licensed emoji set** — **OpenMoji** (CC BY-SA), **Twemoji** (CC-BY 4.0) or **Noto Emoji** (OFL/Apache). **Not** Apple/Google/Microsoft emoji (not licensed for commercial print). Credit per licence.
3. Typeset every card (word + emoji) in Affinity Publisher / InDesign; same black back on all cards (built).
4. Design the box + a little key art (stark wordmark style — exists). The one spot worth a designer.
5. Proof twice (cheap prototype, then real-stock proof; check back-print bleed).
6. Disclose honestly (human-written, human-typeset; any AI only for promo/box).

**Art cost (text + emoji)**

| Item | Cost | Who |
|---|---|---|
| Card layout (template + typeset ~150 cards) | $0–800 | DIY afternoon, or a designer |
| Emoji set | $0 | open-licensed |
| Card back | done | already built |
| Box + key art | $150–800 | designer, wordmark style |
| **All-in art** | **≈ $150–1,600** | vs $5–13K illustrated |

## 5. Compliance & rights

- **AI disclosure** — human-written puns + human-typeset text/emoji → AI not the main source. See `kickstarter-disclosure.md`.
- **Sexual-content rule** (updated May 2026) — vet the "Sex" topic card and the "Pundressed" 18+ expansion; keep the base game PG-13, gate or off-platform the NSFW deck. See `kickstarter-disclosure.md`.
- **Originality & emoji** — every pun original/rights-clear; emoji from a commercially-licensed open set with attribution.

## 6. Campaign build

- Category **Games › Tabletop Games**; goal **$5,000**; pledge floor ~$5; hero tier = one copy; add-ons lift the average; stretch goals through the run.
- Assets already drafted (video script, pledge ladder, logo/wordmark/card back, image-gen prompts for box/promo). Detail in the [Kickstarter playbook](https://claude.ai/code/artifact/49b930db-f384-4685-a373-027cade40db1) — its $12k/$55k figures and "human illustrator" track are **superseded** here ($5,000 goal, text+emoji deck). Brand art on `main` under `assets/kickstarter/`.

## 7. Cross-campaign overlaps

| When | Collides | Fix |
|---|---|---|
| Jan 27–Feb 29 '28 | Toothpencil shipping overlaps Pun's pre-launch/warm-up | Fulfilment house for Toothpencil |
| Mar 14–28 '28 | Dice prototype & review during Pun's live campaign | Finish Dice before Feb 29, or keep light until Apr 4 |
| Jun 8–30 '28 | Pun fulfilment overlaps the Dice live campaign | Fulfilment house for Pun |

## 8. Decisions to make now

- First Kickstarter? (gates pre-launch-page approval timing)
- Final card count & size? (poker 63×88 assumed)
- First-run copies? (MPC vs factory)
- Which emoji set? (OpenMoji / Twemoji / Noto)
- Disclose AI? (yes, minimal)
- EU/UK backers? (DriveThruCards no longer ships cards to the EU)
- Rights to all puns? (must be original/clear)
- Can you front $1–2K?

**Immediate next moves:** confirm card list → pick emoji set + build MPC template (typeset 6 sample cards) → send the quote emails (`printer-quote-emails.md`) to WinGo/Delano/Panda/Ad Magic → order a DriveThruCards prototype → draft the AI/content disclosure (`kickstarter-disclosure.md`).
