# Prompt: fix laptop vs phone across all three pages (final-1)

Load these skills first: `responsive-split`, `mobile-check`, `massivue-website-strategist`.
Pages: `/` · `/academy/enterprises` · `/academy/universities`.

## Problem (from Shruti's screenshots, 21 Dec)
| # | Problem | Device |
|---|---|---|
| 1 | "From one course to a certification" cards were shrunk for phones and now look small and empty on laptop | Laptop broke |
| 2 | Same cards on phone: too small, big empty space above and below | Phone |
| 3 | On phone, landing on a section shows a strip of the previous section's photo on top and the next section's white below. Not seamless | Phone, all sections, all 3 pages |
| 4 | The climbing ladder (trail, walker, cards sharpening) is missing on phones; cards show as a plain stack | Phone, all 3 pages |

Likely cause: commit `83c532e` ("compact one-by-one flow cards on every page") changed shared flow-card rules outside a phone-only media block. Confirm with `git show 83c532e -- app/v13.css components/v13/CourseFlow.tsx`.

## Fix 1 · Laptop flow cards back to original size
- Restore the ≥960px look of the flow cards from commit `baca585` (before the compact change): card size, padding, type sizes, icon size, seal placement.
- Move every compact rule from `83c532e` inside `@media (max-width:959px)`.
- Check at 1440 and 1280: four large cards in one row, equal height, text not squeezed. Must match `baca585` laptop screenshots.

## Fix 2 · Phone flow cards a little bigger, no dead space
- Keep the one-row-per-card vertical layout and the line on the left.
- Card: min-height 84px, padding 18px 20px, title 18px, line 15px, icon tile 44px. Seal visual on the last card stays at the right.
- Section: content centred vertically; heading-to-cards gap 28px; no extra empty band above heading or below last card.
- Check at 390, 375, 320: all four cards visible together with the heading, nothing clipped.

## Fix 3 · Every phone section fills the screen (all 3 pages)
Apply the "Phone section rule" from the `responsive-split` skill to every top-level section on all three pages:
- Phone only (`max-width:959px`): `min-height: calc(100svh - var(--hdr, 64px))`, `display:flex; flex-direction:column; justify-content:center`.
- Set `--hdr` to the real sticky header height on phones.
- Backgrounds and photos (with their navy veil) cover the full section on phones; no image strip leaks into the next section.
- Pinned sections (ladder with `.is-live`, 400vh) keep their own height; don't apply min-height to their inner pinned frame.
- Optional, test it: `html{scroll-snap-type:y proximity}` on phones with `scroll-snap-align:start` on sections (not on pinned ones). Remove if it fights the ladder or feels jumpy.
- Laptop: no change.
- Check: scroll each page at 390px; stop at each section's top; only that section is visible.

## Fix 4 · The ladder exists on phones too (all 3 pages)
Today on phones the climbing ladder is missing: cards just show in a plain stack. Build a real phone version of the same ladder.

| Item | Phone spec (≤959px only) |
|---|---|
| Idea | Same climb as laptop, turned upright: Associate at the bottom, Enterprise Leader at the top. Scrolling down = climbing up |
| Pin | Section pins for about 250vh on phones; all four steps fit one screen (heading + 4 cards) at 390×844 and 375×667 |
| Trail | Vertical line on the left with numbered dots 1–4 (1 at bottom). Dotted ahead of the walker, solid behind, same colours as laptop |
| Walker | Same figure with briefcase, smaller (about 28×38px), walks up the line as you scroll; scroll back and it walks down |
| Cards | To the right of the line, full width minus line column. Same colour progression as laptop: white → light blue → mid blue → navy. Each card starts blurred and faint and sharpens when the walker reaches its dot (same effect as laptop) |
| Card size | Padding 14px 16px; title 17px; line 14px, max 2 lines |
| Heading | Two lines as on laptop; the "Take the free AI test" link sits under it |
| Short screens (<600px tall), reduced motion, no JS | No pin, all four cards sharp, line solid, walker hidden |

**What is wrong on phones today (Shruti's iPhone screenshot, 21 Dec) — all must be gone:**
| Problem seen | Required on phone |
|---|---|
| Diagonal line, cards stepped to the right, ragged left edge | Straight vertical line; all 4 cards same width and same left edge |
| Enterprise Leader card pushed to the right edge | Every card sits inside 20px side gutters at 320–430px |
| Round "trend" badge overlaps the "Take the free AI test" line | Remove the badge on phones, or keep ≥24px clear below the link |
| Walker figure overlaps the dot and card 4 | Walker stays in the line column only, never on a card or label |
| Big empty space below the last card | ≤32px after the last card; section height fits the content (pin aside) |
| Heading, link and ladder crowd each other | 12px heading → link, 32px link → first card |

Laptop ladder: no change at all. Diff must show only `max-width:959px` rules and phone-only branches in `components/v13/Levels.tsx` (use the existing `desk` media flag; no window-width checks on first render).
Check on main, enterprise and university pages at 390×844, 375×667 and 320×568, scrolling down and back up.

## For every fix above
Run the "Phone quality checklist" in the `responsive-split` skill on each section you touch, at 320, 375, 390 and 430px.

## Order
1. Run `UNI-LEVELS-PROMPT.md` first (university ladder copy).
2. Then this file, fixes 1 → 4.
3. Commit each fix separately on `final-1`, message starts with `final-1:`.

## Report
| Fix | Laptop changed? | Phone changed? | Checked at | Screenshot |
|---|---|---|---|---|
