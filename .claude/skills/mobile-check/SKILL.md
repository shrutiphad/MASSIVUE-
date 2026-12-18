---
name: mobile-check
description: Use after any visual change to the MASSIVUE Academy website, before saying it is done. Checks every page at phone widths for sideways scroll, cut-off text and crowded sections.
---

# Mobile check

Run this after every UI change. Mobile is the number one priority for this site.

## Steps
1. `npm run build` must pass with no errors.
2. Start `npm run dev`.
3. Run `node scripts/mobile-check.mjs` (needs Playwright: `npx playwright install chromium` once).
   It opens each page at 320, 375, 390 and 430 px, scrolls through it, and reports:
   - sideways scroll (page wider than the screen)
   - elements sticking out past the right edge
   - buttons smaller than 44 px tall
   - console errors
   Screenshots go to `scripts/shots/`.
4. Look at the 390 px screenshots of the pages you changed. Check:
   - headings don't leave one word alone on a line
   - cards are the same height where they sit side by side
   - no text smaller than 13 px
   - the CTA button is easy to tap and visible without hunting
5. Report back to Shruti in a short table: page, width, problem, fixed (yes/no).

## If Playwright isn't installed
Use Chrome DevTools device mode (Cmd+Option+I, then Cmd+Shift+M) at iPhone SE (375) and iPhone 14 (390), and ask Shruti to confirm on her own phone.
