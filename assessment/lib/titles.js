/* Turns a job title someone types into one of our 10 roles, and their field or stream when the title says it.
   Plain matching: instant, no cost, nothing leaves the browser. The visitor always sees the role and confirms it by choosing. */

const FIELD = [
  ["banking", /\b(bank\w*|kyc|aml|credit|loans?|branch|teller)\b/], ["insurance", /\b(insurance|claims?|underwrit\w*|actuar\w*)\b/],
  ["hr", /\b(hr|human resources?|people|l ?& ?d|l and d|learning|talent|recruit\w*|chro|training|placements?)\b/],
  ["esg", /\b(esg|sustainab\w*|climate|carbon|environment\w*|csr)\b/], ["risk", /\b(risk|compliance|legal|law|lawyer|governance|counsel|cro)\b/],
  ["finance", /\b(financ\w*|account(s|ant|ants|ing)|cfo|audit\w*|treasury|tax|controller)\b/],
  ["sales", /\b(sales|marketing|growth|brand|business development|bd|account (manager|executive)|customer success|cmo|content|seo)\b/],
  ["product", /\b(product|ux|ui|designer|design)\b/],
  ["operations", /\b(operations?|ops|production|plant|factory|manufactur\w*|supply|logistics|warehouse|quality|procurement|maintenance|coo)\b/],
  ["it", /\b(it|software|develop(er|ment)|engineer\w*|tech\w*|cto|cio|ciso|data|devops|qa|tester|programmer|scrum|delivery|programme|program|projects?|cyber\w*)\b/],
];
const STREAM = [
  ["engineering", /\b(engineer\w*|it|computer\w*|b ?tech|m ?tech|bca|mca|software|data)\b/], ["business", /\b(business|management|mba|bba|marketing|hr)\b/],
  ["commerce", /\b(commerce|b ?com|m ?com|financ\w*|account\w*|economics)\b/], ["law", /\b(law|llb|llm|legal|governance)\b/],
  ["design", /\b(design|product|ux|architecture)\b/], ["maritime", /\b(maritime|marine|shipping|nautical)\b/], ["sustainability", /\b(sustainab\w*|environment\w*|climate|esg)\b/],
];
const EDU = /\b(college|university|school|institute|institution|academic|faculty|students?)\b/;
/* first match wins, so the most telling titles come first */
const ROLE = [
  ["student", /\b(student|undergrad\w*|learner|studying)\b/],
  ["employee", /\b(intern|trainee|fresher|apprentice|(executive|personal) assistant|assistant to)\b/],
  ["dean", /\b(dean|hod)\b/],
  ["senior", /\bprincipal (engineer|consultant|architect|scientist|designer|analyst|developer)\b/],
  ["institution", /\b(vice chancellor|chancellor|principal|headmaster|headmistress|provost|registrar)\b/],
  ["faculty", /\b(professor|teacher|lecturer|faculty|tutor|researcher|phd)\b/],
  ["founder", /\b(founder|cofounder|owner|entrepreneur|proprietor|self employed)\b/],
  ["depthead", /\b(vice president|vp|avp|svp)\b/],
  ["ceo", /\b(ceo|cfo|cto|coo|cio|cmo|chro|cpo|cro|cdo|ciso|chief|president|managing director|md|executive director|chair(man|woman|person)?|board)\b/],
  ["depthead", /\b(head|director|general manager|gm)\b/],
  ["senior", /\b(account|relationship) manager\b/],
  ["teamlead", /\b(managers?|lead|leader|supervisor|scrum master)\b/],
  ["senior", /\b(senior|sr|expert|specialist|consultant|architect|lawyer|freelanc\w*)\b/],
  ["employee", /\b(junior|jr|associate|analyst|executive|assistant|officer|graduate|coordinator|administrator|employee)\b/],
];
/* who else it could be, closest first */
const NEAR = { student: ["faculty", "employee"], faculty: ["dean", "institution"], dean: ["institution", "faculty"], institution: ["dean", "faculty"], employee: ["senior", "teamlead"], senior: ["employee", "teamlead"],
  teamlead: ["depthead", "senior"], depthead: ["teamlead", "ceo"], founder: ["ceo", "teamlead"], ceo: ["founder", "depthead"] };
const ASKS = ["employee", "senior", "teamlead", "depthead"];

/* offered while typing, so "mar" already helps */
const COMMON = ["HR manager", "HR executive", "Head of HR", "L&D manager", "Finance manager", "Accountant", "Marketing manager", "Marketing executive", "Sales manager", "Sales executive", "Operations manager", "Plant manager", "Project manager", "Program manager", "Product manager", "Software engineer", "Senior software engineer", "Data analyst", "Business analyst", "IT manager", "Compliance officer", "Risk manager", "Branch manager", "Relationship manager, banking", "Claims manager", "Sustainability manager", "Consultant", "Team leader", "Head of department", "Director", "Vice president", "General manager", "CEO", "CFO", "CTO", "COO", "Managing director", "Founder", "Business owner", "Professor", "Teacher", "Lecturer", "Dean", "Principal", "Vice chancellor", "MBA student", "Engineering student", "Commerce student", "Law student"];

const norm = (s) => s.toLowerCase().replace(/\./g, "").replace(/[-/,_()]/g, " ").replace(/\s+/g, " ").trim();
const find = (list, t) => list.find(([, re]) => re.test(t))?.[0] ?? null;

export function readTitle(title) {
  const t = norm(title);
  let role = find(ROLE, t), field = find(FIELD, t);
  if (!role && field && t.length > 3) role = "employee";                                              // "accountant", "developer"
  if (["head", "director"].some((w) => t.includes(w)) && EDU.test(t) && role === "depthead") role = /department/.test(t) ? "dean" : "institution";
  if (!role) return null;
  return { role, own: role === "student" ? find(STREAM, t) : ASKS.includes(role) ? field : null };
}

/* What to show under the box: their own title first, then the closest other roles, then common titles that start the same way */
export function suggest(text) {
  const title = text.replace(/\s+/g, " ").trim(), t = norm(title);
  if (t.length < 2) return [];
  const hit = readTitle(title), out = [], add = (x) => { if (!out.some((o) => norm(o.title) === norm(x.title) && o.role === x.role)) out.push(x); };
  if (hit) {
    add({ title, ...hit });
    const near = norm(title) === "head of department" ? ["dean", ...NEAR[hit.role]] : NEAR[hit.role];
    near.slice(0, 2).forEach((role) => add({ alt: true, title, role, own: ASKS.includes(role) ? hit.own ?? find(FIELD, t) : null }));
  }
  const words = t.split(" ");
  const common = COMMON.filter((c) => { const cw = norm(c).split(" "); return norm(c) !== t && words.every((w) => cw.some((x) => x.startsWith(w))); }).slice(0, hit ? 3 : 6);
  common.forEach((c) => add({ title: c, ...readTitle(c) }));
  return out;
}
