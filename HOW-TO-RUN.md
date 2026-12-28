# MASSIVUE Academy website: how to run (V11)

| Step | Command (VS Code terminal, in this folder) |
|---|---|
| Install once | `npm install` |
| Run locally | `npm run dev` → open http://localhost:3000 |
| Build check | `npm run build` |
| Save and push a change | `git add -A && git commit -m "message" && git push origin v11` |
| Get the latest from GitHub | `git pull origin v11` |
| See another version | `git checkout v5` (or v3 … v10); back with `git checkout v11` |

| Where things are | |
|---|---|
| Main page | `app/page.js` |
| For enterprises | `app/academy/enterprises/page.js` |
| For universities | `app/academy/universities/page.js` |
| Course catalogue | `app/courses/Catalogue.js` |
| Why MASSIVUE | `app/why-massivue/page.js` |
| Styles | `app/globals.css` |
| Shared parts (nav, buttons, email gate, newsletter) | `components/ui.js` |
| Course list and search | `lib/courses.js` |
| Calendly and AI test links | `lib/site.js` |

| Branch | Live link (Vercel) |
|---|---|
| final-version (the live site) | https://massivue-academy-final-version.vercel.app |
| v13 | https://massivue-academy-v13.vercel.app |
| v11 | https://massivue-academy-v11.vercel.app |
| v10 | https://massivue-academy-v10.vercel.app |
| v9 | https://massivue-academy-v9.vercel.app |
| v8 | https://massivue-academy-v8.vercel.app |
| v7 | https://massivue-academy-v7.vercel.app |
| v5 | https://massivue-academy-v5.vercel.app |

GitHub: https://github.com/shrutiphad/MASSIVUE- (every version is a branch). Pushing to a branch does not redeploy Vercel by itself; ask Claude to redeploy, or click Redeploy in Vercel.
