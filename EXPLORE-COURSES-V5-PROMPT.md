# Explore courses v5, and the phone rules for all five pages (28 Dec 2026, final-1)

**Built and live.** This file is the spec to keep to. If something drifts, paste this in Claude Code:

> Read `EXPLORE-COURSES-V5-PROMPT.md` and `CLAUDE.md`. Check the site against section 1 (Explore courses) and section 2 (phones, all five pages). List what fails, fix only that, keep laptop and phone separate, build once, run the checks in section 3, commit.

It replaces `EXPLORE-COURSES-V4-PROMPT.md`.

---

## 1. Explore courses (`/courses`)

### Why it changed
| Problem in v4 | Fix in v5 |
|---|---|
| Changing the AI level only moved a "Start here" tab. The four cards stayed the same | Every role has three separate lists of four. Changing either answer changes the cards |
| "New to AI" was already selected, so people did not know they had to choose | Nothing is selected at the start |
| No instruction | Each question says "Choose one." |

### The two questions
| | Question 1 | Question 2 |
|---|---|---|
| Heading | What do you work in? | How much do you use AI? |
| Line under it | Choose one. | Choose one. After question 1 is answered: Now choose one here. |
| Options | 10 roles | New to AI (I've hardly used it) · Using it already (Emails, research, drafts) · Going deeper (I want to specialise or lead) |
| Number badge | Blue and pulsing when it is the next thing to do, a tick once answered | Same |

### What the visitor sees below
| Answered | Heading | Line under it |
|---|---|---|
| Nothing | Good courses to start with | Answer both questions above to get the four that fit you. |
| Role only | 4 courses for sales and marketing | Now answer question 2 to match them to your level. |
| Level only | 4 courses if you're new to AI | Now answer question 1 to match them to your work. |
| Both | 4 courses for sales and marketing if you're new to AI | Change either answer and the four courses change with it. |

### Rules
- Always exactly four real courses. Lists live in `lib/paths.js`.
- Two levels of the same role share one course at most. Run `node scripts/check-paths.mjs` after any change to the lists.
- "Start here" shows on the first card only when both questions are answered.
- After an answer, the page moves just enough for the change to be seen. Phone: to question 2, then to the courses. Laptop: questions and cards stay on screen together.
- Links work with answers in them: `/courses?role=hr&level=using`. Use these in emails and ads.
- "All 32 courses" and the email box below are unchanged.

---

## 2. Phones: every page, every section

Pages: home `/`, enterprises `/academy/enterprises`, universities `/academy/universities`, Why MASSIVUE `/why-massivue`, Explore courses `/courses`.

| # | Rule | How to check |
|---|---|---|
| 1 | No sideways scroll | `scrollWidth` equals the screen width at 320, 360, 375, 390, 430 |
| 2 | No broken text: no word split mid-word, nothing cut by a card edge or the header | Look at every card at 360 and 390 |
| 3 | Landing pages: each section fills the whole screen under the header, nothing from the next section peeks in | One swipe at a time, top to bottom |
| 4 | Landing pages: one swipe lands on one complete screen. Never a half-faded card or half-cut heading | Same, slow and fast swipes, down and back up |
| 5 | Step sections (course to certification, the ladder): screen holds, one swipe = one card | Same |
| 6 | It must fit with the phone's address bar showing and hidden. Size with `svh` for content, `lvh` for backgrounds | Test both |
| 7 | Why MASSIVUE and Explore courses scroll freely. No snapping on lists and forms | Scroll |
| 8 | Text 14px or more. Small labels 12.5px at the least. Buttons 44px tall | Inspect |
| 9 | Arrow circles stay round, buttons stay on one line where possible | Look |
| 10 | Motion: fade and rise, or fill. Under 0.8s, once. No bounce, no two things moving for attention at once | Watch |
| 11 | With "reduce motion" on, or without JavaScript, everything is visible | Switch it on |
| 12 | Phone CSS goes in `@media (max-width:959px)` only. Laptop page height must be the same before and after | Compare heights at 1440 |

### Fixed on 28 Dec
| Page | Was | Now |
|---|---|---|
| All | Header turned muddy grey over navy sections | Solid header |
| Home, enterprises, universities | Ladder could stop with a card half faded | One swipe = one level |
| Enterprises | On short phones the ladder heading slid under the header | Heading, four cards and button always fit |
| Enterprises, universities | Three service cards were a long stacking scroll with gaps, heading could stop half cut | Two full screens: numbers, then all three cards together |
| Enterprises, universities | Arrow in "Browse all 32" squashed to an oval | Round |
| Home | A fast swipe jumped past the newsletter | Newsletter has its own screen on phones |
| Home, 320px | "What we teach" ran past the screen | Fits with its button |
| Why MASSIVUE | "CorporateLiveWire" split in the wrong place | Breaks cleanly, year on its own line |

---

## 3. Done means
- [ ] `npm run build` passes, `node scripts/check-paths.mjs` passes
- [ ] Section 2 passes on all five pages at 320, 360, 375, 390 and 430 wide
- [ ] Laptop checked at 1440, 1280 and 1024: nothing changed unless asked
- [ ] Checked once on a real iPhone and a real Android phone

## 4. Still open (needs Ahemad)
| Item | Why it matters |
|---|---|
| Email boxes (course unlock, newsletters) do not send the address anywhere | Every lead typed in is lost, and the page says "You are on the list" |
| The free AI fluency test opens the old enterprise assessment | A role-based test would match this page |
