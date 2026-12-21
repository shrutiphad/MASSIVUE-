# Prompt: university page, learning-path section (final-1)

Load the `massivue-website-strategist`, `responsive-split`, `massivue-copy` and `mobile-check` skills first.

## Task
On `/academy/universities`, change the learning-path section (the `<Levels>` call in `app/academy/universities/page.js`, line ~54) so it speaks only to **students, by year of study**.
Faculty are already covered in "Three ways to work with us" (`UNI_WAYS` in `lib/university.ts`). Do not repeat faculty here.

## Why
| Point | Reason |
|---|---|
| Faculty don't climb levels | They get sessions, not certificates (memo deck). The ladder only fits students |
| A dean thinks in years, not level names | "1st–2nd year → Associate" tells them where their students start |
| Keep the ladder component | Same pattern as the main and enterprise pages; already built and mobile-checked |

## Do
1. Reuse `components/v13/Levels.tsx`. Add a `levels` prop (default `LEVELS` from `lib/home`) so the university page can pass its own four cards. Main and enterprise pages stay unchanged.
2. Add `UNI_LEVELS` to `lib/university.ts` with the copy below.
3. Each card shows three things only: title line, one line, one example course. Nothing else.
4. No label or chip above the card title. The year sits inside the title after a middle dot.
5. Example course: one line, small icon (lucide `BookOpen`, 16px), linked to its massivue.com course page (URLs in `lib/courses.js`). On phones it wraps to 2 lines max.
6. Nothing below the ladder. Browse all 32 and the badge → certification flow already appear above.

## Copy
Heading (keep the two-line pattern, second line uses `.soft`):
**A learning path for your students,** *from first year to postgraduate.*

| # | Title | Line | Example course |
|---|---|---|---|
| 1 | Associate · 1st–2nd year | New to AI? Use it well in coursework and everyday tasks. | AI for Non-Tech Professionals |
| 2 | Practitioner · Final year | Apply AI to projects and case work. | Generative AI & Prompt Engineering |
| 3 | Specialist · Master's | Go deep in one field: finance, HR, banking or ESG. | AI-Powered Financial Advisory |
| 4 | Enterprise Leader · MBA | Lead AI strategy and governance. | AI for Business Executives (AIBE) |

Never use: campus, classroom, placement, job-ready, industry-ready, "real industry projects".

## Laptop (≥960px)
| Item | Spec |
|---|---|
| Layout | Keep the rising ladder, walker and scroll pin as on the main page |
| Card width | Same as main page; title 1 line, line max 2 lines, course 1 line |
| Year | Same weight as level name, slightly lighter colour (`--ink` at 70%) |
| Example course | Bottom of card, small text, underline on hover |
| Card 4 | Must not stay blurred when the walker arrives; check the end state |

## Phone (320–430px)
Follow the `responsive-split` skill: phone styles only inside `@media (max-width:959px)`. Laptop look must not change.
| Item | Spec |
|---|---|
| Layout and motion | Use the phone ladder from `FIX-RESPONSIVE-PROMPT.md` Fix 4 (upright climb, walker goes up, cards sharpen). Run that file after this one |
| Card | Full width minus 20px gutters; padding 18px 20px; title 18px, line 15px, course 14px |
| Title wrap | "Associate · 1st–2nd year" must fit one line at 320px; if not, the year goes on its own line under the level, same size |
| Section | Fills the screen like the hero (see `responsive-split`), content centred, no empty bands |
| Tap targets | Course link ≥ 44px tall |

## Checks before done
- `npm run build` passes
- 320 / 375 / 390 / 430 px: no sideways scroll, no clipped text
- Reduced motion and no JS: all four cards visible
- Main and enterprise ladders unchanged
- All four course links open the right massivue.com page
