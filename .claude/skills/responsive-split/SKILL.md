---
name: responsive-split
description: Use before ANY visual change on the MASSIVUE Academy site (main, enterprise, university pages). Laptop and phone are designed and changed separately; a fix for one must never change the other.
---

# Laptop and phone are two designs, not one squeezed design

## The rule
| Rule | Detail |
|---|---|
| Two layouts | Laptop = ≥960px. Phone = ≤959px (tablet 600–959 follows phone unless told otherwise) |
| Laptop is big | Large cards, generous type, room to breathe. Never shrink laptop to make phone fit |
| Phone is compact | Smaller cards, tighter type, but not cramped; no big empty gaps above or below content |
| Scope every change | If the request names one device, change ONLY that device's styles |
| Base styles are frozen | Do not edit rules outside a media query unless the change is meant for both devices AND the user said so |

## How to write CSS here
| Do | Don't |
|---|---|
| Laptop-only rules inside `@media (min-width:960px){ }` | Change a shared class (e.g. `.v13-flow-card`) outside a media query to fix phone |
| Phone-only rules inside `@media (max-width:959px){ }` | Use one size for both and "compromise" |
| Use `clamp()` only when the user wants the same look scaled | Use `clamp()` to hide a layout problem |
| Different JSX per device only when layout truly differs: render both, hide one with `.only-desk` / `.only-mob` | Branch in JS with window width on first render (hydration flash) |
| Motion: give phones their own version (vertical, lighter), never just "off" | Disable an animation on phone to fix spacing |

## Before you edit
1. Say which device(s) the change is for. If unclear, ask.
2. Screenshot the section at 1440px and 390px BEFORE editing.
3. Find the rules involved and note which media block each sits in.

## After you edit (mandatory)
1. `git diff app/*.css components/**` — every changed CSS line must sit inside the right device's media block. If a phone-only task touched a rule outside `max-width:959px`, revert that hunk.
2. Screenshot again at 1440, 1280, 390, 375 and 320. Compare laptop BEFORE vs AFTER: if anything moved on laptop in a phone-only task, it is a bug.
3. Run the `mobile-check` skill.
4. `npm run build` passes.
5. Report in a table: device · section · what changed · screenshot checked (yes/no).

## Phone section rule (all three pages)
Each full section on phones fills the screen edge to edge, like the hero:
- `min-height: calc(100lvh - var(--hdr))`, content centred vertically, background runs full width and full height. Use `lvh`, not `svh`: iPhone Safari hides its address bar while scrolling, and an `svh` section then leaves a strip where the next section shows. Keep content inside the small screen with `--bar` (= 100lvh - 100svh).
- Home, enterprises and universities use firm scroll snapping on phones (end of `app/v13.css`). Scrolling must always settle on one full section. Never remove it.
- Step-by-step sections hold still on screen: one swipe = one card (`.v13-stops` in `CourseFlow.tsx`). Never tie the highlight to the section arriving.
- When a section's top reaches the header, no strip of the previous or next section is visible.
- Short sections: centre the content; long sections (FAQ, catalogue) simply grow.
- Adjacent sections with the same background must not show a seam.

## Phone quality checklist (run on EVERY change, every section touched)
Found on Shruti's iPhone, 21 Dec. None of these may appear at 320, 375, 390 or 430px.
| Problem | Rule |
|---|---|
| Ragged edges | Cards in one list share the same width and left edge. No diagonal or stepped offsets on phone |
| Edge overflow | Nothing touches or crosses the 20px side gutters; no sideways scroll |
| Overlap | No icon, badge, figure or decoration overlaps text, a link, a button or another card |
| Decoration fighting content | Badges, floating icons and figures that don't fit cleanly are hidden on phone, not squeezed |
| Dead space | ≤32px empty space after the last item in a section; content centred in full-screen sections |
| Crowding | Heading → sub-line 12px, sub-line → content 28–32px, card → card 12–16px |
| Tiny cards | Phone cards: padding ≥16px, title ≥17px, body ≥14px. Never shrink below this to "fit" |
| Text wrap | Titles ≤2 lines, body ≤3 lines per card; if longer, shorten copy, don't shrink type |
| Animation missing | Every laptop animation has a phone version; "off" only for reduced motion / no JS / very short screens |
| Section seams | Landing on a section shows only that section (see Phone section rule) |
| Tap targets | Links and buttons ≥44px tall |

Report a row per section: section · each checklist item pass/fail · screenshot width.
