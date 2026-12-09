# Wetware Arcana — printed deck

What the site says about the campaign, and where it came from. The full launch
plan (printer quotes, unit costs, tier margins, funding goal, cash float) is
**not** in this file: this repository is public, and those are not published
numbers. They live in the external launch-plan document.

## Published on aileron.games

These are the only campaign facts the site states. Changing them here is not
enough — they are written into `tarot.html` (the "The printed deck" section)
and `index.html` (the Wetware Arcana card and the carousel slide).

| Fact | Value |
|---|---|
| Platform | Kickstarter |
| Campaign | 20 April – 20 May 2027 |
| Deck | 78 cards, 70 × 120 mm |
| With | Guidebook and tuck box |
| Decks ship | From August 2027 |

Deliberately not published yet, because the launch plan still marks them
provisional: the funding goal, the pledge tiers and their prices, the printer,
and the stock and finish. The site says specification is settled against a
printed proof before anything is promised, which is the plan's own position.

## The call to action

There is no email capture on the site. The launch plan's first marketing step
is to add one before 23 February 2027, and to put the Kickstarter pre-launch
link on the deck once that page exists. Until then the button on `tarot.html`
is a `mailto:` to hello@aileron.games — honest, works with no backend, and
needs replacing with a real list before the pre-launch page goes live.

Netlify Forms is **not enabled** on this project. Netlify's API lists zero
forms for the site (`get-forms-for-project` returns `[]`) and the project
reports `forms: not enabled`, so a `data-netlify="true"` form on this site is
markup that collects nothing.

That is not only a Wetware problem. `weji.html` already carries such a form
(`name="weji-launch"`, with the hidden `form-name` field and honeypot), and
`kickstarter/campaign-plan.md` calls it the campaign's top-of-funnel feeding
the launch-day audience. With no form registered, those submissions are not
reaching Netlify. Worth checking before relying on either list.

## Where the source plan has gone stale

The launch plan is a 6 December 2026 snapshot and describes a deck that has
since changed. Do not copy its product copy onto the site without checking it:

- It names the suits **Cultures, Nucleases and Organs**. They are Flasks,
  Pipettes and Colonies.
- It names the court **Spore, Vector, Matrix, Architect**. They are Aliquot,
  Kinesis, Quorum, Ferment.
- It gives the card as **320 × 520** and says the layout needs rework before
  printing. The card is 320 × 549, which is 70 × 120 mm; that work is done.
- It describes **eight culture media** and **3–8 print mutations per run**,
  and sells a "Mutation Pack" add-on. Both features have been removed: the
  deck prints in one palette and has no mutations.
- It says **painted art is not live** because the art manifest 404s. All 78
  plates are painted and live.

The same goes for `dist/wetware-arcana-grok/` and any pack exported from it:
that export predates the renames and still carries the old suit names.
