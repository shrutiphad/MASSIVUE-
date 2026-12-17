/* MASSIVUE Academy V7: course data for the finder and catalogue.
   Names, levels, minutes and links from the master sheet; descriptions from each course page on massivue.com. */
const MV = (function () {
  const AI = "AI & Digital Transformation", SUS = "Sustainability & Green Finance", SA = "Standalone";
  const B = "https://massivue.com/courses/";
  const C = [
    { n: "AI for Non-Tech Professionals", a: AI, l: "Associate", m: 80, s: "ai-for-non-tech-professionals",
      d: "Understand what AI can and cannot do, pick the right tools, write prompts that work and use AI responsibly. No coding.",
      t: "beginner new starter nontech basics fundamentals literacy prompt chatgpt copilot claude gemini tools everyday daily work student graduate fresher manager hr finance operations sales marketing admin responsible safe" },
    { n: "AI in Business & Work", a: AI, l: "Associate", m: 80, s: "ai-in-business-work",
      d: "How AI is used across industries, how to work with AI tools using the CRAFT framework, and how to apply it responsibly in your role.",
      t: "beginner business work workflow productivity tools prompt llm operations sales marketing customer manager team student graduate career general office" },
    { n: "AI Change Management: Upskilling & Reskilling", a: AI, l: "Associate", m: 80, s: "ai-change-management-upskilling-reskilling",
      d: "Decide who gets developed and redeployed as AI arrives, and bring people with you: skills gaps, pathways and change communication.",
      t: "hr people l&d learning development change management transformation workforce reskilling upskilling talent leader manager adoption culture champions" },
    { n: "AI-Enabled Innovation & Green Skills", a: AI, l: "Associate", m: 80, s: "ai-enabled-innovation-green-skills",
      d: "See how AI speeds up the green economy, from climate forecasting to ESG reporting, and build green-AI skills. No coding.",
      t: "beginner green sustainability climate esg innovation environment student graduate energy career" },
    { n: "Generative AI & Prompt Engineering", a: AI, l: "Practitioner", m: 90, s: "generative-ai-prompt-engineering",
      d: "Practical fluency with generative AI: how it works, how to prompt it well, how to design AI workflows and use it safely at work.",
      t: "genai generative prompt prompting chatgpt copilot claude gemini workflow content writing marketing sales proposals reports automation intermediate" },
    { n: "Building AI Projects & Real-World AI Solutions", a: AI, l: "Practitioner", m: 80, s: "building-ai-projects-real-world-ai-solutions",
      d: "How real AI systems are designed, built and shipped: model choice, RAG, agents, production and safety. No coding.",
      t: "build builder projects agents agentic rag architecture product engineer technical developer data scientist it solutions systems computer science engineering" },
    { n: "AI Business Consulting", a: AI, l: "Practitioner", m: 80, s: "ai-business-consulting",
      d: "How AI transformation is diagnosed, scoped and delivered inside organisations: readiness, use cases, business cases.",
      t: "consultant consulting advisory strategy use case business case readiness transformation analyst mba" },
    { n: "AI Project Management", a: AI, l: "Practitioner", m: 80, s: "ai-project-management",
      d: "The failure modes in AI delivery are managerial, not mathematical. Learn to catch them: chartering, sprints, risk and governance.",
      t: "project manager pm pmo delivery agile scrum programme program risk governance planning" },
    { n: "AI-Powered Program & Delivery Management", a: AI, l: "Specialist", m: 80, s: "ai-powered-program-delivery-management",
      d: "Almost everyone has AI tools. Few can show they changed delivery. Use AI for estimates, risk, status reporting and stakeholder updates.",
      t: "program programme delivery pmo project manager portfolio status reports risk estimation gcc delayed critical" },
    { n: "Applied AI HR Talent Management", a: AI, l: "Specialist", m: 80, s: "applied-ai-hr-talent-management",
      d: "AI across hiring, performance, pay equity, internal mobility and workforce planning, used fairly and explained clearly.",
      t: "hr human resources people talent recruiting recruitment hiring screening onboarding performance chro hrbp payroll workforce analytics" },
    { n: "AI-Powered Banking Operations", a: AI, l: "Specialist", m: 80, s: "ai-powered-banking-operations",
      d: "Agent supports, analyst decides: AI for KYC, AML alert triage and investigations, designed to survive a supervisory review.",
      t: "bank banking kyc aml compliance operations fraud financial services bfsi risk regulator" },
    { n: "AI-Powered Financial Advisory", a: AI, l: "Specialist", m: 80, s: "ai-powered-financial-advisory",
      d: "AI-assisted advice with the right guardrails: client profiling, grounded answers, explainability and fairness.",
      t: "financial advisory advisor wealth relationship manager investment bank banking bfsi finance client" },
    { n: "AI-Powered Service Professionals (Financial Services)", a: AI, l: "Specialist", m: 80, s: "ai-powered-service-professionals-financial-services",
      d: "Retrieve, verify, explain: using AI in customer service without passing its mistakes to the customer.",
      t: "customer service support contact centre call center bank banking insurance financial services bfsi front line" },
    { n: "AI for Business Executives (AIBE)", a: AI, l: "Enterprise Leader", m: 80, s: "ai-for-business-executives-aibe",
      d: "A fast strategic AI briefing for leaders: where AI creates value, how to build a strategy and lead responsible adoption.",
      t: "executive leader ceo cxo cfo coo director head vp board senior leadership strategy founder" },
    { n: "Digital Strategy for AI Business Success", a: AI, l: "Enterprise Leader", m: 80, s: "digital-strategy-for-ai-business-success",
      d: "Model access is table stakes. Build the strategy, operating model and data advantage competitors cannot buy.",
      t: "strategy executive leader director operating model competitive digital founder ceo senior" },
    { n: "Digital Transformation Lead", a: AI, l: "Enterprise Leader", m: 70, s: "digital-transformation-lead",
      d: "Lead digital transformation: platforms, customer networks, innovation and AI, finished with a leadership capstone.",
      t: "transformation lead leader digital platform innovation change director head" },
    { n: "ESG & Sustainability Fundamentals", a: SUS, l: "Associate", m: 90, s: "esg-sustainability-fundamentals",
      d: "A working foundation in ESG: materiality, the three pillars, greenwashing risks and the main reporting frameworks.",
      t: "esg sustainability beginner basics fundamentals materiality reporting greenwashing csr environment student graduate" },
    { n: "Green Finance Fundamentals", a: SUS, l: "Associate", m: 80, s: "green-finance-fundamentals",
      d: "How sustainability fits into modern finance: climate risk, ISSB disclosure, green bonds and transition finance.",
      t: "green finance sustainable finance climate risk bonds investment bank banking finance commerce cfa analyst beginner" },
    { n: "AI-Driven Sustainability & ESG", a: SUS, l: "Associate", m: 80, s: "ai-driven-sustainability-esg",
      d: "How AI is changing ESG data, emissions tracking and sustainability reporting under CSRD and ISSB. No coding.",
      t: "esg ai sustainability reporting data emissions carbon csrd issb gri" },
    { n: "GHG & Carbon Management Professional", a: SUS, l: "Practitioner", m: 80, s: "ghg-carbon-management-professional",
      d: "Build an auditable greenhouse-gas inventory: Scope 1, 2 and 3, supplier data, assurance and targets.",
      t: "carbon ghg emissions scope net zero decarbonisation manufacturing operations procurement supply chain energy" },
    { n: "Sustainability Insurance & Re-Insurance", a: SUS, l: "Practitioner", m: 83, s: "sustainability-insurance-reinsurance",
      d: "How sustainability is reshaping underwriting, claims and capital in insurance and reinsurance.",
      t: "insurance reinsurance underwriting claims insurer actuarial risk" },
    { n: "Sustainable Investment in Practice", a: SUS, l: "Practitioner", m: 89, s: "sustainable-investment-in-practice",
      d: "Sustainable investing in practice: approaches, portfolio construction, ESG ratings and avoiding impact washing.",
      t: "investment investor portfolio asset management fund esg ratings wealth analyst cfa" },
    { n: "ESG Risk Professional", a: SUS, l: "Specialist", m: 113, s: "certified-esg-risk-professional",
      d: "How ESG risk is identified, assessed and managed inside an enterprise risk framework.",
      t: "esg risk compliance enterprise risk audit climate scenario human rights governance" },
    { n: "AI-Powered Net Zero Consultant", a: SUS, l: "Specialist", m: 82, s: "certified-ai-powered-net-zero-consultant",
      d: "How AI closes the gap between a net-zero commitment and a net-zero result.",
      t: "net zero climate consultant decarbonisation scope 3 ai energy" },
    { n: "Systems Thinking & Circular Product Design", a: SUS, l: "Specialist", m: 90, s: "systems-thinking-circular-product-design",
      d: "Circularity is a design decision. Tools for circular business models and design for disassembly.",
      t: "circular economy product design systems thinking manufacturing designer engineer" },
    { n: "Net Zero Maritime Operations", a: SUS, l: "Specialist", m: 80, s: "net-zero-maritime-operations",
      d: "EU ETS, FuelEU Maritime and CII are already costing money. Manage the part of maritime decarbonisation that is here now.",
      t: "maritime shipping vessel port fuel logistics marine" },
    { n: "Sustainable Lending Instruments & Structuring", a: SUS, l: "Specialist", m: 133, s: "sustainable-lending-instruments-structuring",
      d: "How sustainable debt is structured: green and sustainability-linked loans and bonds, KPIs and taxonomies.",
      t: "lending loans bonds debt bank banking credit structuring treasury finance" },
    { n: "Pragmatic Product Ownership", a: SA, l: "Standalone", m: 75, s: "pragmatic-product-ownership",
      d: "For the managers and sponsors who decide how much authority a product owner really has.",
      t: "product owner product manager agile scrum mvp prioritisation" },
    { n: "AI Business Strategy Canvas", a: SA, l: "Standalone", m: 42, s: "ai-business-strategy-canvas",
      d: "Find high-impact AI opportunities, align them to business goals and leave with a completed AI roadmap.",
      t: "strategy roadmap founder startup ceo opportunity planning canvas small business sme" },
    { n: "Total Economic Impact of AI", a: SA, l: "Standalone", m: 80, s: "total-economic-impact-of-ai",
      d: "Usage is not value. Build the AI business case finance will sign: baselines, ROI and payback.",
      t: "finance roi business case fp&a cfo budget value investment cost analyst" },
    { n: "The Sustainable Product Playbook", a: SA, l: "Standalone", m: 52, s: "sustainable-product-playbook",
      d: "Design, build and market sustainable products, without greenwashing.",
      t: "product sustainability marketing design greenwashing brand" },
    { n: "SustainAgility Fundamentals", a: SA, l: "Standalone", m: 30, s: "sustainagility-fundamentals",
      d: "The SustainAgility framework in one sitting: making sustainability part of how your organisation works.",
      t: "agile sustainability leadership coach framework change" }
  ];
  C.forEach(c => { c.url = B + c.s; });

  /* Words people type → concepts. Each concept boosts courses whose tags include its keys. */
  const SYN = {
    hr: ["hr", "human resources", "people team", "people ops", "talent", "recruit", "hiring", "l&d", "learning and development", "chro", "payroll", "onboarding"],
    finance: ["finance", "financial", "fp&a", "accounting", "accounts", "cfo", "budget", "commerce", "b.com", "bcom", "ca ", "chartered"],
    bank: ["bank", "banking", "bfsi", "kyc", "aml", "fintech", "credit"],
    insurance: ["insurance", "insurer", "underwriting", "claims", "reinsurance"],
    invest: ["invest", "portfolio", "asset management", "wealth", "fund", "cfa"],
    esg: ["esg", "sustainab", "climate", "green", "environment", "carbon", "net zero", "netzero", "emission", "ghg", "csr", "energy"],
    maritime: ["maritime", "shipping", "vessel", "port", "marine"],
    exec: ["ceo", "cxo", "coo", "cto", "cio", "director", "vp", "head of", "executive", "board", "founder", "senior leader", "leadership"],
    manager: ["manager", "team lead", "lead a team", "i lead", "supervisor", "managing"],
    project: ["project", "programme", "program", "pmo", "delivery", "scrum", "agile"],
    product: ["product"],
    consult: ["consult", "advisory", "analyst"],
    build: ["build", "developer", "engineer", "coding", "technical", "agent", "rag", "computer science", "cse", "it ", "data scien", "b.tech", "btech"],
    beginner: ["new to", "beginner", "basics", "start", "non-tech", "non tech", "nontech", "no background", "fresher", "never used"],
    student: ["student", "graduate", "college", "university", "fresher", "intern", "final year", "mba", "degree"],
    genai: ["chatgpt", "copilot", "claude", "gemini", "prompt", "genai", "generative", "llm", "ai tool"],
    sales: ["sales", "account", "business development", "bd ", "proposal", "crm"],
    marketing: ["marketing", "content", "brand", "campaign", "social media"],
    ops: ["operations", "ops", "process", "admin", "reports", "documents", "back office", "supply chain", "procurement"],
    service: ["customer service", "support", "contact centre", "call center", "front line"],
    strategy: ["strategy", "roadmap", "business case", "roi", "value"],
    change: ["change", "transformation", "adoption", "reskill", "upskill"],
    manufacturing: ["manufactur", "factory", "plant", "industrial"],
    startup: ["startup", "start-up", "sme", "small business", "founder"]
  };
  /* concept → tag words that count as a match in course tags */
  const TAGS = {
    hr: ["hr", "people", "talent", "hiring", "l&d", "workforce"], finance: ["finance", "roi", "fp&a", "cfo", "commerce", "financial"],
    bank: ["bank", "banking", "bfsi", "kyc"], insurance: ["insurance"], invest: ["investment", "investor", "portfolio", "wealth"],
    esg: ["esg", "sustainability", "climate", "green", "carbon", "net"], maritime: ["maritime"],
    exec: ["executive", "leader", "ceo", "cxo", "director", "senior", "founder"], manager: ["manager", "team", "leader"],
    project: ["project", "pmo", "delivery", "program", "programme"], product: ["product"], consult: ["consultant", "consulting", "advisory"],
    build: ["build", "builder", "agents", "technical", "engineer", "developer"], beginner: ["beginner", "basics", "fundamentals", "new", "starter"],
    student: ["student", "graduate", "career"], genai: ["genai", "prompt", "chatgpt", "copilot", "generative"], sales: ["sales", "proposals"],
    marketing: ["marketing", "content"], ops: ["operations", "reports", "workflow", "procurement"], service: ["service", "customer"],
    strategy: ["strategy", "roadmap", "business"], change: ["change", "transformation", "adoption"], manufacturing: ["manufacturing"],
    startup: ["founder", "startup", "sme"]
  };
  const LABEL = { hr: "HR and people work", finance: "finance", bank: "banking", insurance: "insurance", invest: "investing",
    esg: "sustainability and ESG", maritime: "maritime", exec: "leading at a senior level", manager: "leading a team",
    project: "projects and delivery", product: "product work", consult: "consulting", build: "building with AI",
    beginner: "starting from the basics", student: "starting your career", genai: "AI tools like ChatGPT and Copilot",
    sales: "sales", marketing: "marketing", ops: "operations", service: "customer service", strategy: "strategy",
    change: "leading change", manufacturing: "manufacturing", startup: "running a small business" };

  const rx = {};
  function has(q, w) {
    w = w.trim();
    if (!rx[w]) { const e = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); rx[w] = new RegExp("(^|[^a-z0-9])" + e + (w.length <= 3 ? "(?![a-z])" : ""), "i"); }
    return rx[w].test(q);
  }
  function concepts(q) {
    const out = [];
    for (const k in SYN) if (SYN[k].some(w => has(q, w))) out.push(k);
    return out;
  }
  function score(c, cs, q) {
    let s = 0; const hit = [];
    const tags = " " + c.t + " " + c.n.toLowerCase() + " ";
    cs.forEach(k => { if (TAGS[k].some(w => tags.includes(" " + w))) { s += (k === "beginner" || k === "student" || k === "manager") ? 2 : 4; hit.push(k); } });
    q.toLowerCase().split(/[^a-z&.]+/).filter(w => w.length > 3).forEach(w => { if (tags.includes(w)) s += 1; });
    if (cs.includes("beginner") || cs.includes("student")) { if (c.l === "Associate") s += 2; if (c.l === "Enterprise Leader") s -= 2; }
    if (cs.includes("exec")) { if (c.l === "Enterprise Leader") s += 2; }
    if (!cs.includes("esg") && c.a === SUS && cs.length) s -= 1;
    if (!cs.includes("maritime") && /maritime/.test(c.t)) s -= 3;
    return { c, s, hit };
  }
  function recommend(q, n) {
    const cs = concepts(q);
    let r = C.map(c => score(c, cs, q)).filter(x => x.s > 0).sort((a, b) => b.s - a.s || (a.c.l === "Associate" ? -1 : 1));
    if (!r.length) r = ["ai-for-non-tech-professionals", "ai-in-business-work", "esg-sustainability-fundamentals"].map(s => ({ c: C.find(c => c.s === s), s: 0, hit: [] }));
    return { concepts: cs, picks: r.slice(0, n || 3), all: r };
  }
  function why(p, cs) {
    const k = p.hit.find(h => !["beginner", "student"].includes(h)) || p.hit[0];
    const lv = { Associate: "No background needed.", Practitioner: "Builds on the basics.", Specialist: "Goes deep in one field.", "Enterprise Leader": "Built for senior leaders.", Standalone: "Stands on its own." }[p.c.l];
    return (k ? "Matches " + LABEL[k] + ". " : "A good first step. ") + lv;
  }
  return { C, AI, SUS, SA, concepts, recommend, why, LABEL, has };
})();
export default MV;
