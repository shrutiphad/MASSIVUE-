// Single source of truth. Names and prices copied exactly from the master Excel sheet
// (massivue_microcredentials_certifications.xlsx). Certification parts follow massivue.com/courses.
const AI = "AI & Digital Transformation";
const SUS = "Sustainability & Green Finance";
const SA = "Standalone";

const COURSES = [
  { name: "AI for Non-Tech Professionals", area: AI, level: "Associate", price: 199, mins: 80, topics: ["GenAI"], roles: ["starter", "student"], url: "https://massivue.com/courses/ai-for-non-tech-professionals" },
  { name: "AI in Business & Work", area: AI, level: "Associate", price: 199, mins: 80, topics: ["GenAI"], roles: ["starter", "student", "manager"], url: "https://massivue.com/courses/ai-in-business-work" },
  { name: "AI Change Management: Upskilling & Reskilling", area: AI, level: "Associate", price: 199, mins: 80, topics: ["AI strategy"], roles: ["hr", "manager"], url: "https://massivue.com/courses/ai-change-management-upskilling-reskilling" },
  { name: "AI-Enabled Innovation & Green Skills", area: AI, level: "Associate", price: 199, mins: 80, topics: ["GenAI", "ESG"], roles: ["starter", "student"], url: "https://massivue.com/courses/ai-enabled-innovation-green-skills" },
  { name: "Generative AI & Prompt Engineering", area: AI, level: "Practitioner", price: 199, mins: 90, topics: ["GenAI"], roles: ["starter", "student", "product", "consultant"], url: "https://massivue.com/courses/generative-ai-prompt-engineering" },
  { name: "Building AI Projects & Real-World AI Solutions", area: AI, level: "Practitioner", price: 199, mins: 80, topics: ["AI delivery"], roles: ["product", "delivery", "student"], url: "https://massivue.com/courses/building-ai-projects-real-world-ai-solutions" },
  { name: "AI Business Consulting", area: AI, level: "Practitioner", price: 199, mins: 80, topics: ["AI strategy"], roles: ["consultant"], url: "https://massivue.com/courses/ai-business-consulting" },
  { name: "AI Project Management", area: AI, level: "Practitioner", price: 199, mins: 80, topics: ["AI delivery"], roles: ["delivery", "manager"], url: "https://massivue.com/courses/ai-project-management" },
  { name: "AI-Powered Program & Delivery Management", area: AI, level: "Specialist", price: 199, mins: 80, topics: ["AI delivery"], roles: ["delivery", "hr"], url: "https://massivue.com/courses/ai-powered-program-delivery-management" },
  { name: "Applied AI HR Talent Management", area: AI, level: "Specialist", price: 199, mins: 80, topics: ["AI in functions"], roles: ["hr"], url: "https://massivue.com/courses/applied-ai-hr-talent-management" },
  { name: "AI-Powered Banking Operations", area: AI, level: "Specialist", price: 299, mins: 80, topics: ["AI in functions"], roles: ["finance"], url: "https://massivue.com/courses/ai-powered-banking-operations" },
  { name: "AI-Powered Financial Advisory", area: AI, level: "Specialist", price: 299, mins: 80, topics: ["AI in functions"], roles: ["finance"], url: "https://massivue.com/courses/ai-powered-financial-advisory" },
  { name: "AI-Powered Service Professionals (Financial Services)", area: AI, level: "Specialist", price: 299, mins: 80, topics: ["AI in functions"], roles: ["finance"], url: "https://massivue.com/courses/ai-powered-service-professionals-financial-services" },
  { name: "AI for Business Executives (AIBE)", area: AI, level: "Enterprise", price: 199, mins: 80, topics: ["Enterprise AI", "AI strategy"], roles: ["leader"], url: "https://massivue.com/courses/ai-for-business-executives-aibe" },
  { name: "Digital Strategy for AI Business Success", area: AI, level: "Enterprise", price: 199, mins: 80, topics: ["Enterprise AI", "AI strategy"], roles: ["leader"], url: "https://massivue.com/courses/digital-strategy-for-ai-business-success" },
  { name: "Digital Transformation Lead", area: AI, level: "Enterprise", price: 199, mins: 70, topics: ["Enterprise AI"], roles: ["leader", "manager"], url: "https://massivue.com/courses/digital-transformation-lead" },

  { name: "ESG & Sustainability Fundamentals", area: SUS, level: "Associate", price: 199, mins: 90, topics: ["ESG"], roles: ["starter", "esg", "student"], url: "https://massivue.com/courses/esg-sustainability-fundamentals" },
  { name: "Green Finance Fundamentals", area: SUS, level: "Associate", price: 199, mins: 80, topics: ["Green finance"], roles: ["starter", "finance", "student"], url: "https://massivue.com/courses/green-finance-fundamentals" },
  { name: "AI-Driven Sustainability & ESG", area: SUS, level: "Associate", price: 199, mins: 80, topics: ["ESG", "GenAI"], roles: ["esg", "starter"], url: "https://massivue.com/courses/ai-driven-sustainability-esg" },
  { name: "GHG & Carbon Management Professional", area: SUS, level: "Practitioner", price: 299, mins: 80, topics: ["Carbon & net zero"], roles: ["esg"], url: "https://massivue.com/courses/ghg-carbon-management-professional" },
  { name: "Sustainability Insurance & Re-Insurance", area: SUS, level: "Practitioner", price: 299, mins: 83, topics: ["Green finance", "Climate risk"], roles: ["finance"], url: "https://massivue.com/courses/sustainability-insurance-reinsurance" },
  { name: "Sustainable Investment in Practice", area: SUS, level: "Practitioner", price: 299, mins: 89, topics: ["Green finance"], roles: ["finance"], url: "https://massivue.com/courses/sustainable-investment-in-practice" },
  { name: "ESG Risk Professional", area: SUS, level: "Specialist", price: 299, mins: 113, topics: ["Climate risk", "ESG"], roles: ["esg", "finance"], url: "https://massivue.com/courses/certified-esg-risk-professional" },
  { name: "AI-Powered Net Zero Consultant", area: SUS, level: "Specialist", price: 199, mins: 82, topics: ["Carbon & net zero"], roles: ["consultant", "esg"], url: "https://massivue.com/courses/certified-ai-powered-net-zero-consultant" },
  { name: "Systems Thinking & Circular Product Design", area: SUS, level: "Specialist", price: 199, mins: 90, topics: ["Carbon & net zero", "Product"], roles: ["product", "esg"], url: "https://massivue.com/courses/systems-thinking-circular-product-design" },
  { name: "Net Zero Maritime Operations", area: SUS, level: "Specialist", price: 299, mins: 80, topics: ["Carbon & net zero"], roles: ["maritime"], url: "https://massivue.com/courses/net-zero-maritime-operations" },
  { name: "Sustainable Lending Instruments & Structuring", area: SUS, level: "Specialist", price: 299, mins: 133, topics: ["Green finance"], roles: ["finance"], url: "https://massivue.com/courses/sustainable-lending-instruments-structuring" },

  { name: "Pragmatic Product Ownership", area: SA, level: "Standalone", price: 199, mins: 75, topics: ["Product"], roles: ["product"], url: "https://massivue.com/courses/pragmatic-product-ownership" },
  { name: "AI Business Strategy Canvas", area: SA, level: "Standalone", price: 199, mins: 42, topics: ["AI strategy", "Product"], roles: ["product", "leader", "consultant"], url: "https://massivue.com/courses/ai-business-strategy-canvas" },
  { name: "Total Economic Impact of AI", area: SA, level: "Standalone", price: 199, mins: 80, topics: ["AI strategy", "Enterprise AI"], roles: ["leader", "finance"], url: "https://massivue.com/courses/total-economic-impact-of-ai" },
  { name: "The Sustainable Product Playbook", area: SA, level: "Standalone", price: 199, mins: 52, topics: ["Product", "ESG"], roles: ["product"], url: "https://massivue.com/courses/sustainable-product-playbook" },
  { name: "SustainAgility Fundamentals", area: SA, level: "Standalone", price: 299, mins: 30, topics: ["ESG"], roles: ["starter", "esg"], url: "https://massivue.com/courses/sustainagility-fundamentals" },
];

const CERTS = [
  { name: "Certified Associate in AI & Digital Transformation", area: AI, level: "Associate", price: 499, parts: ["AI for Non-Tech Professionals", "AI in Business & Work", "AI Change Management: Upskilling & Reskilling", "AI-Enabled Innovation & Green Skills"], url: "https://massivue.com/certifications/certified-associate-ai-digital-transformation" },
  { name: "Certified Practitioner in AI & Digital Transformation", area: AI, level: "Practitioner", price: 799, parts: ["Generative AI & Prompt Engineering", "Building AI Projects & Real-World AI Solutions", "AI Business Consulting", "AI Project Management"], url: "https://massivue.com/certifications/certified-practitioner-ai-digital-transformation" },
  { name: "Certified AI HR Specialist", area: AI, level: "Specialist", price: 799, parts: ["AI-Powered Program & Delivery Management", "Applied AI HR Talent Management"], url: "https://massivue.com/certifications/certified-ai-hr-specialist" },
  { name: "Certified AI Finance Specialist", area: AI, level: "Specialist", price: 499, parts: ["AI-Powered Financial Advisory", "AI-Powered Service Professionals (Financial Services)"], url: "https://massivue.com/certifications/certified-ai-finance-specialist" },
  { name: "Certified AI Banking Specialist", area: AI, level: "Specialist", price: 499, parts: ["AI-Powered Banking Operations", "AI-Powered Service Professionals (Financial Services)"], url: "https://massivue.com/certifications/certified-ai-banking-specialist" },
  { name: "Certified AI Maritime Specialist", area: AI, level: "Specialist", price: 799, parts: [], url: "https://massivue.com/certifications/certified-ai-maritime-specialist" },
  { name: "Certified Enterprise Leader in AI & Digital Transformation", area: AI, level: "Enterprise", price: 799, parts: ["AI for Business Executives (AIBE)", "Digital Strategy for AI Business Success", "Digital Transformation Lead"], url: "https://massivue.com/certifications/certified-enterprise-leader-ai-digital-transformation" },
  { name: "Certified Associate in Sustainability & Green Finance", area: SUS, level: "Associate", price: 499, parts: ["ESG & Sustainability Fundamentals", "Green Finance Fundamentals", "AI-Driven Sustainability & ESG"], url: "https://massivue.com/certifications/certified-associate-sustainability-green-finance" },
  { name: "Certified Practitioner in Sustainability & Green Finance", area: SUS, level: "Practitioner", price: 799, parts: ["GHG & Carbon Management Professional", "Sustainability Insurance & Re-Insurance", "Sustainable Investment in Practice"], url: "https://massivue.com/certifications/certified-practitioner-sustainability-green-finance" },
  { name: "Certified ESG Risk Specialist", area: SUS, level: "Specialist", price: 499, parts: ["AI-Driven Sustainability & ESG", "ESG Risk Professional"], url: "https://massivue.com/certifications/certified-esg-risk-specialist" },
  { name: "Certified Net Zero Specialist", area: SUS, level: "Specialist", price: 499, parts: ["AI-Powered Net Zero Consultant", "Systems Thinking & Circular Product Design"], url: "https://massivue.com/certifications/certified-net-zero-specialist" },
  { name: "Certified Maritime Net Zero Specialist", area: SUS, level: "Specialist", price: 499, parts: ["Net Zero Maritime Operations"], url: "https://massivue.com/certifications/certified-maritime-net-zero-specialist" },
  { name: "Certified Sustainable Finance Specialist", area: SUS, level: "Specialist", price: 499, parts: ["Sustainability Insurance & Re-Insurance", "Sustainable Lending Instruments & Structuring"], url: "https://massivue.com/certifications/certified-sustainable-finance-specialist" },
  { name: "Certified Green Finance Expert: Natural Capital Management", area: SUS, level: "Expert", price: 799, parts: [], url: "https://massivue.com/certifications/certified-green-finance-expert-natural-capital-management" },
];

const ROLES = {
  starter: "Just starting with AI or ESG",
  student: "Student or graduate",
  manager: "Team lead or manager",
  leader: "CXO or senior leader",
  product: "Product manager or owner",
  delivery: "Project or delivery manager",
  hr: "HR or L&D",
  finance: "Banking, finance or insurance",
  esg: "Sustainability or ESG",
  consultant: "Consultant",
  maritime: "Maritime or shipping",
};

const LEVELS = ["Associate", "Practitioner", "Specialist", "Enterprise"];
const TOPICS = ["GenAI", "AI strategy", "AI delivery", "AI in functions", "Enterprise AI", "ESG", "Carbon & net zero", "Climate risk", "Green finance", "Product"];

const INSIGHTS = [
  { kind: "Blog", src: "MASSIVUE", title: "Your Scrum Team in the Age of Agents: AI Moved the Bottleneck", url: "https://massivue.com/blog/scrum-team-age-of-agents" },
  { kind: "Blog", src: "Protum", title: "AI, junior staff and judgement", url: "https://protum.ai/insights/ai-junior-staff-judgement" },
  { kind: "Article", src: "LinkedIn", title: "How do you show a regulator your people are competent in AI?", url: "https://www.linkedin.com/pulse/how-do-you-show-regulator-your-people-competent-ai-melinda-tan-yv90f" },
  { kind: "Press release", src: "PRLog", title: "Protum releases free AI Lifecycle Playbooks as AI moves the bottleneck from building to deciding", url: "https://www.prlog.org/13187407-protum-releases-free-ai-lifecycle-playbooks-as-ai-moves-the-bottleneck-from-building-to-deciding.html" },
];
