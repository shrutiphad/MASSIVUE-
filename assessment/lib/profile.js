/* Turns a result into something personal: an AI type, one strength, one risk, their own answers and a four-week plan.
   Works on top of engine.js. No scoring here. */

/* one colour per area, the same everywhere: bloom, plan, courses, share picture */
export const COLOR = { knowledge: "#8DB8DD", daily: "#3E8CC7", checking: "#E3A94A", safe: "#5FBF8A", growth: "#E8805F" };
export const SHORT = { knowledge: "Knowledge", daily: "Daily use", checking: "Checking", safe: "Safety", growth: "Growth" };
export const WORD = { high: "Strong", mid: "Getting there", low: "Work on this" };

const TYPES = {
  knowledge: { name: "the Thinker", high: "You know what AI can and can't do, and you choose your tasks with that in mind.", mid: "You have a fair idea of what AI can and can't do." },
  daily: { name: "the Doer", high: "You put AI to work on real tasks instead of just talking about it.", mid: "You already use AI for some real tasks." },
  checking: { name: "the Fact-checker", high: "You don't take AI's word for it. You go back to the source.", mid: "You already question what AI tells you." },
  safe: { name: "the Guardian", high: "You think about people, data and rules before you press send.", mid: "You are careful about what you share with AI." },
  growth: { name: "the Builder", high: "You learn by making things, and you can show what changed.", mid: "You are actively learning and trying things out." },
};
const FRESH = { name: "the Fresh Start", line: "You are at the beginning. A few simple habits will take you a long way from here." };
const ALL = { name: "the All-rounder", line: "You understand AI, use it, check it and keep it safe. That mix is what makes people trust your work." };
const EVEN = { name: "the Steady One", line: "No area stands out, high or low. You have a base you can build on in any direction." };

const SPOT = {
  knowledge: "What could trip you up is trusting AI on the wrong things.", daily: "What holds you back is using it too little on real work.",
  checking: "What could trip you up is trusting an answer too early.", safe: "What could trip you up is what you share.", growth: "What is missing is something to show for it.",
};
/* what the weakest area can cost, by kind of role */
const RISK = {
  knowledge: { student: "In an exam or an interview, you could repeat an AI mistake with full confidence.", faculty: "Students will ask you why AI got something wrong. They need a clear answer from you.", professional: "You could give AI the jobs it is worst at, such as exact figures, and find out too late.", leader: "You could pick the wrong first project, and your team will decide that AI doesn't work.", top: "You could approve a tool because of a good demo, without knowing where it fails." },
  daily: { student: "You spend hours on things AI could help you practise, plan or understand faster.", faculty: "You still build every quiz and plan from zero, and that time comes out of teaching.", professional: "You do by hand what a good request could draft for you in minutes.", leader: "Everyone works AI out alone, so the quality depends on who did the work.", top: "You make decisions about something you rarely touch yourself." },
  checking: { student: "One false reference can cost you marks for work that was otherwise good.", faculty: "One wrong answer key reaches a whole class at once.", professional: "The mistake goes out under your name, not the tool's.", leader: "Errors get through because everyone thinks someone else checked.", top: "You could take a big decision on a number that nobody checked." },
  safe: { student: "You could break a rule nobody explained to you, or share something private.", faculty: "Student names and work could end up in a tool your institution never approved.", professional: "One pasted file can put client data where it should never be.", leader: "If the rule isn't clear, your team will learn it from the first leak.", top: "If something goes wrong, you will be asked who was responsible." },
  growth: { student: "You can say that you know AI, but you have little to show for it yet.", faculty: "Your best ideas stay in one classroom and end when the term does.", professional: "If you can't show what AI changed in your work, nobody sees it.", leader: "People stop after the first training, because nothing asks them to go on.", top: "You pay for tools and can't say what got better." },
};
const STEP = { knowledge: "Learn where AI fails", daily: "Put AI on one real task", checking: "Check before you trust", safe: "Set your limits", growth: "Make something to show" };
/* week four: the thing this person can take to someone else */
const SHOW = {
  student: ["Add it to your portfolio", "Write one page: the problem, what AI did, and what you checked and changed."],
  faculty: ["Share it with your department", "Show one quiz or lesson you made with AI, with your notes on what you corrected."],
  dean: ["Bring it to your faculty meeting", "Present one agreed rule and one result from a single course."],
  institution: ["Put it on the agenda", "Take one AI goal, with a named owner, to your next leadership meeting."],
  employee: ["Show your manager", "Pick one task you now do better, and show the before and after."],
  senior: ["Teach it to one colleague", "Write down your best AI workflow with its review points, then hand it over."],
  teamlead: ["Test your team", "Ask everyone to take this test, then compare where you stand together."],
  depthead: ["Test your managers", "Ask each of them to take this test, then choose the one skill to train first."],
  founder: ["Write your one-page rule", "What you use AI for, what you never share, and who checks the work."],
  ceo: ["Test your leadership team", "Ask them to take this test, then compare your answers on risk and results."],
};

const RARE = ["checking", "growth", "safe", "daily", "knowledge"];   // decides a tie for the strongest area
const RISKY = ["safe", "checking", "knowledge", "daily", "growth"];  // same order as engine.js

export function getProfile({ result: r, role, questions, answers, picked = {} }) {
  const by = (key) => r.areas.find((a) => a.key === key);
  const max = Math.max(...r.areas.map((a) => a.score)), min = Math.min(...r.areas.map((a) => a.score));
  const best = by(RARE.find((k) => by(k).score === max && (max === min || k !== r.lowest.key)));
  const second = [...r.areas].filter((a) => a.key !== r.lowest.key).sort((a, b) => a.score - b.score || RISKY.indexOf(a.key) - RISKY.indexOf(b.key))[0];
  const fresh = best.band === "low", even = !fresh && !r.strongAll && max === min;
  const t = TYPES[best.key];
  const type = fresh ? FRESH : r.strongAll ? ALL : even ? EVEN : { name: t.name, line: t[best.band] };

  /* their own words: the best answer in the strongest area, the weakest in the lowest */
  const said = (area, dir) => {
    const q = questions.filter((x) => x.area === area).sort((a, b) => dir * (answers[b.id] - answers[a.id]))[0];
    const a = q.a.find((x) => x.i === picked[q.id]) ?? q.a.find((x) => x.s === answers[q.id]);
    return { q: q.q, a: a.t, best: a.s === 4, why: q.why };
  };
  const good = said(best.key, 1);
  const course = r.courses[2];
  /* a strong result everywhere needs a harder plan, not the basics */
  const steps = r.strongAll ? [
    { area: r.lowest.key, title: "Write down how you work", text: "Put your best AI workflow on one page, with the points where you check it yourself." },
    { area: second.key, title: "Teach one person", text: "Show it to someone who is just starting, and watch where they get stuck." },
  ] : [
    { area: r.lowest.key, title: STEP[r.lowest.key], text: r.lowest.next },
    { area: second.key, title: STEP[second.key], text: second.next },
  ];
  return {
    type, score: r.total, fresh, best,
    spot: r.strongAll || fresh || even ? null : SPOT[r.lowest.key],
    strength: { area: best, title: fresh ? "Your best area so far" : "What you do well", text: fresh ? `${SHORT[best.key]} is where you scored highest. Build from there.` : best.band === "mid" ? t.mid : best.meaning, said: { ...good, why: good.best ? good.why : null } },
    risk: { area: r.lowest, title: r.strongAll ? "Where to go next" : "What could trip you up", text: r.strongAll ? "You scored high everywhere. Your next gain is helping other people get there: teach it, or set the standard where you work or study." : RISK[r.lowest.key][role.group], said: r.strongAll ? null : said(r.lowest.key, -1) },
    plan: [
      ...steps,
      { area: r.lowest.key, title: "Take one short course", text: `${course.minutes} minutes, at your own pace.`, course },
      { area: best.key, title: SHOW[role.key][0], text: SHOW[role.key][1] },
    ],
  };
}
