# AI fluency test

Live: https://massivue-assessment.vercel.app. Deployed from the branch `assessment-live`, which is a copy of this folder.

| Part | File |
|---|---|
| Questions, words by industry and field, levels | `lib/questions.json` |
| Scoring and every rule for the result | `lib/engine.js` (check with `npm run check`) |
| Job title to role | `lib/titles.js` |
| Links, colours, where the email form sits (`FORM`) | `lib/site.js` |
| Screens | `components/` |
| PDF report | `lib/server/report.js` |
| Saving, private links, 60-day repeat | `app/api/`, `lib/server/store.js` |
| Make outreach links | `scripts/make-links.mjs` |
| The questions used before 31 Dec 2026, not in use | `archive/questions-v4.json` |

| Link | What it does |
|---|---|
| `/?s=email`, `onepager`, `deck`, `website` | Records where people came from |
| `/?role=ceo` | Skips the role question |
| `/?c=code` | Private outreach link: name and work known, no form |
| `/?again=run` | The five-question repeat, linked in each PDF |

| Setting in Vercel | Needed for |
|---|---|
| Private Blob store, connected to the project | Saving tests and leads, private links, the 60-day repeat |
| `HUBSPOT_FORM_ID` | Copying each lead to HubSpot. Form fields: email, firstname, lastname, jobtitle, message. No CAPTCHA |

Not built yet: sending the report by email, follow-up emails, the team test.
| Design rule | Detail |
|---|---|
| Colour | Each skill has one (`lib/site.js`). The screen, card and petal take the colour of the skill they are about |
| Palette | Purple, green, turquoise, yellow, orange. No pink. Purple is only for this test. "What you do well" is always orange, "What to fix first" always green |
| Italic | Only for the person's own words ("You said") |
| Shape | The petal (`lib/petal.js`): its size always shows a score or a step |
| Styles | `app/base.css` shared, `app/test.css` start to score, `app/result.css` result. Laptop and phone blocks are separate |

Rule: every sentence about a person comes from an answer they gave.
