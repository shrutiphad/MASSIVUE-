# Prompt: closing "Book a call" section, enterprises + universities (final-1)

Load skills: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.
Pages: `/academy/enterprises`, `/academy/universities` only. Main page unchanged.

## Problem
The navy "Book a call" strip sits mid-page between the ladder and the FAQ. It interrupts the flow, asks before objections are answered, and is just a heading + button.

## Change
1. Move the call section to the END of both pages: Ladder → FAQ → **Call section** → Newsletter (small) → Footer.
2. Rebuild it as a two-part closing section: heading + an "invite card" that shows what the 30-minute call covers.
3. Remove the old `ent-call` strip from the middle of both pages.

## Copy (keep the existing headings)
| Page | Heading (2nd part in `.it`) | Agenda on the invite card | Button |
|---|---|---|---|
| Enterprises | Let's start with one team *and one workflow.* | 1. Pick the team and the workflow · 2. Agree how we measure before and after · 3. Leave with a 10-person pilot plan | Book a call |
| Universities | Let's look at one department *and what a first pilot could be.* | 1. Pick the department and who joins · 2. Choose faculty sessions, a student batch, or both · 3. Leave with a one-term pilot plan with 30/60-day reviews | Book a call |

Invite card header: "30-minute call · Video · Free". Secondary text link under the button: "Not ready? Take the free AI fluency test →" (TEST link).
No fake time slots, names or availability.

## Laptop (≥960px)
| Item | Spec |
|---|---|
| Layout | Navy section (same navy gradient as now), two columns: heading left (5/12), invite card right (6/12) |
| Invite card | White card, radius 20px, soft shadow; header row with calendar icon (lucide `CalendarDays`) + "30-minute call · Video · Free"; three agenda rows with numbered circles; full-width navy "Book a call →" button at the bottom of the card |
| Motion | On reveal the card rises 24px and fades in; agenda rows tick in one by one (circle fills blue, 150ms apart); button arrow nudges once. Reduced motion: all static |
| Spacing | Section padding 120px top/bottom; heading max 2 lines |

## Phone (≤959px)
| Item | Spec |
|---|---|
| Layout | One column: heading, then invite card full width (20px gutters), test link under the card |
| Card | Padding 20px; agenda text 15px; button full width, 52px tall |
| Section | Fills the screen per the Phone section rule; no strip of FAQ or newsletter visible |
| Motion | Same rise + tick, lighter (rows 120ms apart) |

## Newsletter after it
Keep the existing `Newsletter` but as one compact card on paper, not a full band, so the call stays the last big ask.

## Checks
- Screenshots at 1440 and 390 for both pages (320 final)
- Phone quality checklist from `responsive-split` passes
- Calendly links keep their per-page tags (`CAL + "enterprise"` / `CAL + "university"`)
- Main page: no change in git diff
- `npm run build` passes once; commit: `final-1: closing call section with agenda card on enterprises and universities`
