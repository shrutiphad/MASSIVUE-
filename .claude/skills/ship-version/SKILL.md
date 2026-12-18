---
name: ship-version
description: Use when Shruti asks to save, push, publish, deploy or make a new version of the MASSIVUE Academy website.
---

# Ship a version

## Same version (small changes)
1. `npm run build` passes, and the `mobile-check` skill is done.
2. `git add -A && git commit -m "<what changed, in plain words>"`
3. Ask before pushing, then `git push origin <branch>`.
4. Vercel does not redeploy on push. Tell Shruti to click **Redeploy** on the version's Vercel project, or run `npx vercel --prod` if she has the Vercel CLI signed in.

## New version (bigger rework)
1. Never edit an old version branch. Create the next one from the current one: `git checkout -b v13`.
2. Make the changes, build, run `mobile-check`, commit, then push the new branch (ask first).
3. The new branch needs its own Vercel project named `massivue-academy-v13` (framework: Next.js, branch: v13). Shruti can create it in Vercel, or ask Claude in the claude.ai chat to deploy it.

## Always
- Tell Shruti the live link and the branch name in a two-line table.
- Never force-push and never delete branches.
