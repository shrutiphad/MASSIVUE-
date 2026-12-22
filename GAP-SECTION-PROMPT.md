> Superseded by GAP-SECTION-V2-PROMPT.md (22 Dec). Do not run this version.

# The gap in three statements, enterprises + universities (final-1)

Replaces the four-card version (too much to read). Load skills: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.
Pages: `/academy/enterprises`, `/academy/universities`. Position: right after the hero, before stats + offer.

## Idea
One statement on screen at a time, very large. Nothing to read around it: no cards, icons, statistics or paragraphs.
Under it, one line with a gap: it widens (the problem), MASSIVUE Academy closes it (the help), then the section turns navy (the authority) and runs into the photo section.

## Copy
| Statement | Job | Enterprises | Universities |
|---|---|---|---|
| 1 | What they lack | You have the AI. *The work hasn't changed.* | Your students use AI every day. *The syllabus hasn't caught up.* |
| 2 | Why now, and what we do | Other teams are learning it now. *We'll train yours on its own work.* | Another batch graduates this year. *Let's bring industry AI to the next one.* |
| 3 | Why us | Anyone can teach AI. *We teach what we do for clients.* | Anyone can teach AI. *We bring how companies really use it.* |
| Line, left → right | The two sides of the gap | AI tools → Daily work | Syllabus → Industry |

Button with statement 3 only: Book a call (`enterprise-gap` / `university-gap`).
Rules: under 16 words per statement; no statistics; no promised results; no named competitors.

## Motion
| Scroll | Statement | Line |
|---|---|---|
| 0–32% | 1 | Gap widens |
| 32–66% | 2 rises in, 1 leaves upward | Blue fills the gap, "MASSIVUE Academy" appears above it |
| 66–100% | 3, section turns navy, button appears | Closed |

Statements play on their own clock (first half, then second half), so wherever the visitor stops, the statement is finished. Scrolling back reverses it.

## Laptop and phone are separate
| | Laptop (≥960px) | Phone (≤959px) |
|---|---|---|
| Pinned length | 340vh | 300svh |
| Type | 3.4–5.4rem | about 41px at 390px wide |
| Line | 8vh from the bottom | 36px from the bottom |

No JS, reduced motion or a screen under 480px tall: the three statements stand under each other, no line.
Files: `components/v13/GapSection.tsx`, `lib/gaps.ts` (all copy), one `.gap-` block at the end of `app/v13.css`.
