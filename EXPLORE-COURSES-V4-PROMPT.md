# Explore courses, version 4 (28 Dec 2026, final-1)

**Replaced by `EXPLORE-COURSES-V5-PROMPT.md`. Do not build from this file.** It replaces section 4 of `WHY-COURSES-V3-PROMPT.md`.
Page: `/courses`. Load skills first: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.

---

## 1. Why we are changing it (team call, 28 Dec, 9:15 am)

| What was said | Who | What it means |
|---|---|---|
| "I think it's not clear to people… they just consider them as boxes. How do I know that these are the courses?" | Sandeep | The four cards never say they are courses |
| "People don't know they need to change it first." | Sandeep | The sentence looks like a headline, not a choice |
| "Maybe that layout is not correct… just show it in grid or something like that." | Sandeep | One big card and three small ones is confusing. Use an even grid |
| "Make it more intuitive. So people say, okay, I work in sales marketing, so…" | Sandeep | Picking your role must be the obvious first step |
| "Currently… it shows nothing." | Ahemad | He opened the page and did not see any courses |
| "Showcase all the courses and certifications" / "Not all." | Ahemad / Sandeep | Do not dump all 32. Keep a few open, but show clearly that there are more |

**Goal:** within 5 seconds a visitor knows (1) these are courses, (2) tap your role, (3) these ones are for you.

## 2. What stays and what goes

| Stays | Goes |
|---|---|
| `lib/courses.js`, `lib/paths.js` paths, `MV.recommend` | The big sentence with hidden dropdowns (`.cs-say`, `.cs-pick`) |
| 4 open courses, 28 behind the email, `useGate().unlock` | One big navy card + three small ones (`.cs-path`) |
| Search, subject and pathway filters | Labels "Skip if you know this" |
| Rows grouped by pathway after the email | Heading "Or look for something specific." |
| Header, footer, all other pages | |

## 3. New page, top to bottom

```
Heading
What do you work in?        [HR] [Finance] [Banking] [Sales and marketing] …
How much do you use AI?     [ New to AI | Using it already | Going deeper ]
----------------------------------------------------------------
4 courses for sales and marketing
[course card] [course card] [course card] [course card]
----------------------------------------------------------------
All 32 courses      search, subject, pathway
course names (locked) + email box "28 more courses"
```

### 3.1 Heading
- H1: `Find the right course` + second line in light blue italic: `for your work.`
- Line under it: `Short courses in AI and sustainability, about 80 minutes each. Pick your role to see yours.`
- H1 colour `#1D4F7A`, second line `#4C97CC`, text `#54677B`.

### 3.2 Role: visible buttons, not a dropdown
- Question as a real label (H2 size, not tiny text): `What do you work in?`
- Ten buttons, all visible, in this order: HR · Finance · Banking · Sales and marketing · Operations · Project delivery · Consulting · Product and tech · Sustainability · I'm a student
- Add two display names per field in `lib/paths.js`: `c` for the button ("Sales and marketing") and `r` for the results heading ("sales and marketing"; for the student field "students"). Do not change the course paths.
- Look: white pill, 1px `#C9D8E6` border, text `#1D4F7A`. Hover: border `#1F6FA8`. Selected: filled `#1F6FA8`, white text, small tick in front.
- **Nothing is selected on first load.** The visitor makes the first choice.
- Tapping the selected role again clears it.

### 3.3 Experience: one three-part switch
- Label: `How much do you use AI?`
- Options: `New to AI` · `Using it already` · `Going deeper` (maps to STAGES 0, 1, 2). Default: New to AI.
- A blue thumb slides to the chosen part (0.35s).
- For Sustainability and before any role is picked it still works; it only moves the "Start here" mark.

### 3.4 Results: an even grid of course cards
Results heading (H2), always in view above the cards:

| State | Heading |
|---|---|
| No role picked | `Good courses to start with` |
| Role picked | `4 courses for sales and marketing` (uses the `r` name) |

- No role picked: show these four so the page is never empty: `ai-for-non-tech-professionals`, `generative-ai-prompt-engineering`, `applied-ai-hr-talent-management`, `esg-sustainability-fundamentals`. No "Start here" mark in this state.
- Role picked: the four from `lib/paths.js`, in path order.

**Every card is the same size and must read as a course:**

| Row | Content | Example |
|---|---|---|
| 1 | Book icon + the word Course + minutes | `Course · 80 min` |
| 2 | Name | `Generative AI & Prompt Engineering` |
| 3 | Description, 2 lines max | from `lib/courses.js` |
| 4 | Medal icon + certification, only if `CERT` has one | `Counts toward Certified Practitioner in AI & Digital Transformation` |
| 5 | Button-like link, pinned to the bottom | `View course ↗` |

- White card, 1px `#DCE4EC` border, 16px radius. The whole card is one link, opens in a new tab.
- The card matching the experience level gets a 2px `#1F6FA8` border and a filled blue tab at the top saying `Start here`. **Same size as the others.**
- Never dim, dash or shrink the other cards.

### 3.5 All courses
- H2: `All 32 courses`. Line under it: `Search by topic, or filter by subject and pathway.`
- Locked list: the **course names stay readable**; only the description is blurred, with a small lock at the end of each row. This proves there are real courses behind the box. Show 6 rows, fading out.
- Clicking a locked row puts the cursor in the email box.
- Email box: heading `28 more courses`, line `Enter your email once to open all 32.`, button `Open all courses`, small `No spam. Unsubscribe any time.`
- The count must be real: `items.length` minus the open ones, including after a search or filter.
- Search or filter without an email: best 4 open as rows, the rest locked (as today).
- After the email: all 32 open, grouped by pathway (as today).

## 4. Laptop and phone are two designs

| | Laptop (≥960px) | Phone (≤959px) |
|---|---|---|
| H1 | One line, up to 3.6rem | Two lines, up to 2.2rem |
| Questions | Role on the left (about 62%), experience on the right (about 38%), one row | Stacked |
| Role buttons | Wrap to two rows, 46px tall | All visible, wrapped, 42px tall, 8px gap, 15px text. **No sideways scroll**; hidden options are the problem we are fixing |
| Switch | 52px tall | Full width, 48px tall, 14.5px text |
| Course cards | 4 equal columns, 18px gap, equal height | One column, 12px gap. Description 2 lines. About 170 to 190px tall each |
| Space heading → questions → results | 36px / 44px | 20px / 26px |
| First screen must show | Questions, results heading and the top half of all four cards (1440×900) | Heading, all ten roles, the switch and the results heading (390×760) |

Tap targets at least 42px. Text at least 14px. Phone styles only inside `@media (max-width:959px)`.

## 5. Motion (short and useful)
| Moment | What happens |
|---|---|
| Role tapped | Button fills blue in 0.2s; tick appears |
| Results change | Heading cross-fades 0.25s; cards rise 16px and fade in, 60ms apart, 0.5s, `cubic-bezier(.16,1,.3,1)` |
| Phone, results heading below the screen | After a role is tapped, scroll smoothly so the results heading sits 20px under the header |
| Experience changed | Thumb slides; the `Start here` tab moves to the right card. Cards do not reload |
| First load | Everything still and visible. No entrance animation |
| Reduced motion | No movement, no smooth scroll |

## 6. Links that open with a role chosen
- `/courses?role=sales` selects that role on load (keys from `lib/paths.js`: hr, finance, banking, sales, operations, projects, consulting, tech, esg, student). Unknown value: ignore.
- Update the address when a role is tapped (`history.replaceState`), so the link can be copied into outreach emails.
- Keep `?q=` working as it does now.
- The new AI fluency test can later send people here with their role. Do not build the test in this task.

## 7. Access
- Role buttons: a labelled group, each a real `<button>` with `aria-pressed`.
- Experience: radio group with arrow keys.
- Results heading: `aria-live="polite"`.
- Without JavaScript: heading, role buttons and the four starter courses are visible.
- Selected state must not rely on colour only (that is why there is a tick).

## 8. Copy rules
- Say "course" in plain sight: heading, results heading, every card.
- No "popular", "best-selling" or "most chosen"; we have no data for it.
- No small label text above headings. No guarantees of jobs, pay or productivity.

## 9. Build steps
1. Edit only: `app/courses/Catalogue.js`, `app/courses/courses.css`, `lib/paths.js` (add `c` and `r`).
2. Delete the unused `.cs-say`, `.cs-pick`, `.cs-path`, `.cs-more`, `.cs-go`, `.cs-tag` styles, including the phone block added on 23 Dec.
3. Do not touch other pages, `components/ui.js`, `globals.css` or `v13.css`.
4. Run `npm run build` once.
5. Screenshot 1440×900 and 390×760 in three states: nothing picked, Sales and marketing + Going deeper, after the email. Fix what is wrong, maximum 2 rounds.
6. Then check 375, 360, 320 and 1024 for sideways scroll and cut text only.
7. In `WHY-COURSES-V3-PROMPT.md`, mark section 4 as superseded by this file.

## 10. Done when
| Test | Pass |
|---|---|
| Someone new opens the page | Can say "these are courses" and "I pick my role" without help |
| First load | Four real courses visible, nothing blurred in that grid |
| Tap Sales and marketing | Heading says `4 courses for sales and marketing`; four matching courses show |
| Tap Going deeper | `Start here` moves to the third course; card sizes do not change |
| Tap the role again | Goes back to `Good courses to start with` |
| `/courses?role=hr` | HR is already selected |
| Search "carbon" | 4 open rows, the rest locked, count is right |
| Email entered | All 32 open and stay open after a refresh |
| Phone | All ten roles visible without scrolling sideways |

Commit as `final-1: explore courses v4, role buttons and even course grid`. Push to `final-1` only after Shruti says yes.
