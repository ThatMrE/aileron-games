# Weji — Kickstarter Launch Checklist

Runbook for the **late-summer 2027** launch. Pairs with `campaign-plan.md`.
Launch: **Tue Aug 10, 2027, 9 AM ET** · ends **Thu Sep 2, 2027** · US boards
ship **Sep 27 – Oct 15** (before Halloween). Statuses reflect the Dec 2026 brief.

## Decide & fix (Dec 2026 → Jan 2027)
- [x] Choose timing — late-summer 2027 (Elliot, Dec 5, 2026).
- [x] Fix the stale countdown on aileron.games/weji — now points at **Aug 10, 2027**, pre-launch/waitlist only, no "live" claim.
- [x] Drop "Ouija" for "spirit board" on aileron.games/weji (title, meta, tagline, manifest).
- [ ] **wejiboard.com** (separate site): stop looking like a live store (the "$35 Order Now" mailto), drop "Ouija," add a "Notify me / Follow on Kickstarter" capture, and use the one shared spec sheet.
- [ ] Confirm **who makes the boards** and get **3 engraving quotes** on the real file.
- [ ] Freeze the **spec + emoji grid** (birch plywood, 30+ emoji + YES/NO, walnut planchette); weigh/measure the packed unit.
- [ ] Trademark + entity/bank check; Kickstarter identity verification (18+, ID, supported bank).

## Prototype & media (Jan → May 2027)
- [ ] Prototype v2: 3–5 production-representative boards; test glide, finish, weight, packed size (by ~Jan 29).
- [ ] Photo + video shoot in **February** against the prototype (no renders). Campaign video final by **Jul 20**.
- [ ] Finish story copy, tiers, shipping rates. Confirm the **$3k–$5k cash float** for July materials.
- [ ] Submit draft to Kickstarter for review by **~May 25**.

## Pre-launch page (~Jun 15, 2027)
- [ ] Create the Kickstarter **"coming soon"** page; put its URL in **`PRELAUNCH_URL`** in `weji.html` → "Follow on Kickstarter" button appears.
- [ ] **Move the email list into a real email tool.** Submissions land in **Netlify → Forms → `weji-launch`**; export them for launch / 72-hour / final-day sends.
- [ ] Verify capture: submit a test on https://aileron.games/weji and confirm it appears in Netlify Forms.
- [ ] Build tier / stretch-goal graphics, project thumbnail, hero GIF.

## List building (Jun 15 → Aug 9)
- [ ] Target **2,500+ leads**; hardest push **Jul 13 – Aug 9** (late leads convert better).
- [ ] Make a Weji/Aileron social account (keep the personal X for launch-day posts).
- [ ] Seed spooky/paranormal/party-game creators + a few curiosity shops with review boards so posts land in late August.
- [ ] Paid-lead ad tests (~$1.70/lead benchmark), heavier in July/early August.

## Materials & pilot (July 2027)
- [ ] Pre-order wood, walnut, packaging for a conservative first batch (paid from cash).
- [ ] **Pilot run of 20 boards** — time every step; photograph QC samples; keep a backup cutting shop quoted.

## Launch day (Tue Aug 10, 2027)
- [ ] Email blast + pre-launch followers; Early Bird opens; daily updates.
- [ ] Set **`KICKSTARTER_URL`** in `weji.html` to the live campaign, commit, deploy → the countdown/form swap to the **Back Weji** button. Verify on production.
- [ ] Lead with "in time for Halloween" + the free digital demo.

## During the campaign (Aug 10 → Sep 2)
- [ ] After a strong first week (~70% funded), start cutting US standard + Early Bird boards. If clearly behind, **pause and tell backers** the date may slip.
- [ ] Weekly updates (funded!, stretch goals, behind-the-scenes); reply fast.
- [ ] Mid-campaign press/creator outreach; reveal costed stretch goals as milestones hit.

## Fulfillment (Sep → Nov 2027)
- [ ] Surveys out immediately at close (Sep 2). Payout starts ~Sep 16; bank ~Sep 21 – Oct 6.
- [ ] Batch 2 after surveys (Sep 8–24); keep ~10% spares. Deluxe extras only if they don't delay the US wave.
- [ ] **US shipping Sep 27 – Oct 15** (USPS Ground Advantage). **Hard cutoff Oct 22.**
- [ ] Fallback: if a US board can't ship by Oct 22, send a **printable digital Weji** the week of Oct 25 and ship the board right after.
- [ ] **International + Custom boards in November** (don't promise Halloween delivery outside the US).

## The three switches in `weji.html`
| Constant | When to set | Effect |
|---|---|---|
| `LAUNCH_DATE` | set (Aug 10, 2027) | Countdown + "goes live" copy |
| `PRELAUNCH_URL` | coming-soon page exists | "Follow on Kickstarter" button |
| `KICKSTARTER_URL` | launch day | Swaps countdown/form → "Back Weji on Kickstarter" |
