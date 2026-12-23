> Superseded by WHY-COURSES-V3-PROMPT.md. Do not run this file.

# Prompt: premium revamp of /why-massivue and /courses (final-1)

Load skills first: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.
Run ONE page per run: Part A (/why-massivue) first, commit, stop. Then Part B (/courses), commit, stop.

## Goal
Both pages look and move like the three landing pages (main, enterprises, universities): same navy/paper rhythm, same type, same motion language. **Content stays the same**: every heading, line, number, link and course. Only layout, visual treatment and motion change.

## Hard rules
| Rule | Detail |
|---|---|
| Content | Same copy, numbers, links, course data, email gate (4 free courses). Don't add or delete claims |
| Reuse, don't invent | Use the v13 system: `hero-full` paper hero, navy sections with photo + navy veil (as `ent-offer-photo` / main "built by MASSIVUE"), `StatsRow`/counters, `v13-icards` with `data-tone`, `Rise`/`Reveal`, CourseFlow line-fill, Fraunces `.soft`/`.it` on the second line of headings |
| Colours | Navy `#0E1F2F`/`#16324D`, ink `#0E2A47`, blue `#1F6FA8`; accents only green `#2F8559`, amber `#C2811F`, coral `#D65A3A`. No purple. No blue text on blue |
| No eyebrow labels | No small caps text above headings (e.g. the current "Education partners" `<small>`); turn it into a proper heading or remove the label |
| Laptop vs phone | Separate designs per `responsive-split`. Laptop big, phone compact. Run the Phone quality checklist on every section |
| Motion | Purposeful only: reveal, count-up, line fill, card lift. transform/opacity only. Reduced motion and no JS: everything visible, static |
| Section rhythm | Alternate paper / white / navy like the landing pages; hairline between same-colour neighbours; every phone section fills the screen (Phone section rule) |

## Part A · /why-massivue (`app/why-massivue/page.js`)
Story order stays: Hero → Numbers → Consulting → Frameworks → Academy → Awards + partners → Results → Our frameworks → Final call.

| # | Section | Laptop | Phone |
|---|---|---|---|
| 1 | Hero "We teach what we do for clients." | Full-screen paper hero like the other pages: H1 two lines (second line `.it`), lead, Book a call. Faint navy line motif in the background, still | Same, centred, fills screen, CTA visible without scroll |
| 2 | Numbers (30+, 8, trained, 4.8/5) | Navy band with `v13-team.jpg` under a navy veil (settles from slight zoom on scroll, like main page). Big white figures counting up, thin rules between | 2×2 grid, figures 34–40px, photo kept with veil |
| 3 | Consulting → Frameworks → Academy | Horizontal 3-step flow: line fills left to right on scroll, each step rises as the line reaches it (CourseFlow pattern). Icons from lucide (Briefcase, Layers, GraduationCap) | Vertical line on the left, same fill and rise, same card width and left edge |
| 4 | Awards and endorsements + partners | 4 award tiles in a row: white cards, amber laurel/trophy icon tile, award name bold, body below; subtle gold shine once on reveal. Partners as one row of names with thin dividers under its own small heading (h3, not an eyebrow) | 2×2 award tiles; partners as 2×2 name chips |
| 5 | Results (6 cards) | 3×2 grid on paper/white; industry as a coloured pill inside the card; figure 2.6–3rem counting up; hover lifts the card. Source line + "Read the case studies ↗" under the grid | Horizontal swipe row with scroll-snap, 1.15 cards visible, dots under it; source line below |
| 6 | Frameworks we built (Protum, SustainAgility, Xcelgreen) | 3 large cards, each with its own tone top bar (blue / green / teal-blue), short line, "Learn more ↗"; hover lift + arrow nudge | Stacked, full width, same left edge |
| 7 | Final call | Navy band, two-line heading, white button, same as `ent-call` on landing pages | Same, fills screen |

Report but DO NOT change: `30+ transformations`, `8 industries`, `4.8/5` are not in the approved numbers list in CLAUDE.md. List them at the end for Shruti to confirm.

## Part B · /courses (`app/courses/Catalogue.js`)
Keep: search + `MV.recommend` ranking, "why" match text, subject and pathway filters, 4 free cards then email gate, course URLs, CERT line.

| # | Part | Laptop | Phone |
|---|---|---|---|
| 1 | Hero "32 micro-credentials. Find yours in seconds." | Paper hero (not full-screen; search must be in first view). Large pill search box (64px tall, soft shadow, navy Search button). Suggestion chips under it | Search box full width 56px; chips in one horizontal scroll row, no wrap |
| 2 | Filters | Sticky bar under the header once you scroll past the hero: subject chips left, pathway chips right, result count at the end. Active chip navy fill | Sticky single row: two compact dropdown-style buttons "Subject" and "Pathway" opening a bottom sheet with the chips; count shown under the bar |
| 3 | Course cards | 3-column grid, equal heights. Card: coloured left edge by subject (AI = blue, Sustainability = green, Standalone = amber), pathway as a small pill inside the card, title bold, 2-line description, meta line (subject · about N min · counts toward …). Match reason in a light-blue strip when searching. Hover lift. Filter change animates with layout (existing framer `layout`) | 1 column, cards 16px padding, title 17px, description max 3 lines, meta 13px |
| 4 | Locked cards + gate | Next 3 cards shown blurred with a lock icon overlay; then a navy gate card: "{N} more courses" + line + white "Show all courses" button | Same, 2 blurred cards; gate card fills width |
| 5 | Empty / no match | Friendly line + "Clear filters" button | Same |

## Checks
- `npm run build` passes once per part
- Screenshots at 1440 and 390 for each section; 320 for the final check
- Phone quality checklist from `responsive-split` passes on every section
- Email gate still opens and unlocks; all course links work
- Laptop and phone of the five other pages unchanged (git diff touches only these two pages, their new components, and new CSS blocks scoped to them, e.g. `.why-*`, `.cat-*`)

## Report (one table per part)
| Section | Laptop done | Phone done | Animation (laptop / phone) | Checklist pass | Commit |
