# Gap section, version 2: enterprises + universities (final-1)

> Superseded by GAP-SECTION-V3-PROMPT.md. Do not run this file.

Replaces `GAP-SECTION-PROMPT.md` (version 1). Already built; use this file for any later change.
Load skills: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.

## What changed from version 1
| Version 1 | Version 2 |
|---|---|
| Second section, before the statistics | **Third section**: Hero → Stats + offer → **Gap** → Four steps → Learning path → FAQ → Call → Newsletter |
| "Book a call" button on statement 3 | Removed. Too early to ask |
| Vague lines ("The work hasn't changed") | Every line says who and what |
| Statements fade in as blocks | Words come in one after another |
| Background fades to navy | Navy spreads out from the point where the gap closes |
| 340vh / 300svh of scroll | 270vh / 250svh, because the four steps after it are also scroll-driven |

## Copy
| Statement | Job | Enterprises | Universities |
|---|---|---|---|
| 1 | What they lack | Your teams have AI tools. *Most people still work the way they always did.* | Your students use AI every day. *The syllabus hasn't caught up.* |
| 2 | Why now, and what we do | Old habits get harder to change every month. *We train your people on the tasks they do every day.* | This batch graduates with the old syllabus. *Let's give the next one industry AI courses.* |
| 3 | Why us | Anyone can teach the tools. *We teach what our consultants do on real client projects.* | Anyone can teach AI. *We teach how companies really use it.* |
| Line, left → right | The two sides of the gap | AI tools → Daily work | Syllabus → Industry |

Copy rules: a stranger must be able to answer "who?" and "what?" for every line. Under 20 words per statement. No statistics, no promised results, no named competitors, no button.

## Motion
| Scroll | Statement | Line |
|---|---|---|
| 0–32% | 1 | The gap widens |
| 32–66% | 2 comes in word by word, 1 leaves upward | Blue fills the gap; "MASSIVUE Academy" appears above it |
| 66–100% | 3, on navy that spreads from the closed gap | Closed |

Statements play on their own clock, so any stop shows a finished statement. Scrolling back reverses it.
No JS, reduced motion or a screen under 480px tall: the three statements stand under each other.

## Laptop and phone are separate
| | Laptop (≥960px) | Phone (≤959px) |
|---|---|---|
| Pinned length | 270vh | 250svh |
| Type | 3–4.7rem | about 37px at 390px wide |
| Line | 8vh from the bottom | 36px from the bottom |

Files: `components/v13/GapSection.tsx`, `lib/gaps.ts` (all copy), one `.gap-` block at the end of `app/v13.css`.

## Checks before done
- `npm run build`; 1440, 1280, 390, 375 and 320: nothing cut off, no sideways scroll, statement and line never touch.
- Scroll down and back up; reduced motion; joins with the photo section above and the navy steps below.
