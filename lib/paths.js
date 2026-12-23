/* Course finder on /courses: "I work in HR and I'm new to AI."
   One suggested path of four real courses per field, easiest first. Slugs come from lib/courses.js. */
export const FIELDS = [
  { k: "hr", t: "HR", p: ["ai-for-non-tech-professionals", "ai-change-management-upskilling-reskilling", "applied-ai-hr-talent-management", "ai-for-business-executives-aibe"] },
  { k: "finance", t: "finance", p: ["ai-for-non-tech-professionals", "generative-ai-prompt-engineering", "ai-powered-financial-advisory", "ai-for-business-executives-aibe"] },
  { k: "banking", t: "banking", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-powered-banking-operations", "digital-strategy-for-ai-business-success"] },
  { k: "sales", t: "sales or marketing", p: ["ai-for-non-tech-professionals", "ai-in-business-work", "generative-ai-prompt-engineering", "digital-strategy-for-ai-business-success"] },
  { k: "operations", t: "operations", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-powered-program-delivery-management", "digital-transformation-lead"] },
  { k: "projects", t: "project delivery", p: ["ai-in-business-work", "ai-project-management", "ai-powered-program-delivery-management", "digital-transformation-lead"] },
  { k: "consulting", t: "consulting", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-business-consulting", "digital-strategy-for-ai-business-success"] },
  { k: "tech", t: "product or tech", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions", "digital-transformation-lead"] },
  { k: "esg", t: "sustainability", p: ["esg-sustainability-fundamentals", "ai-driven-sustainability-esg", "ghg-carbon-management-professional", "certified-ai-powered-net-zero-consultant"] },
  { k: "student", t: "a student", lead: "I'm", p: ["ai-for-non-tech-professionals", "ai-enabled-innovation-green-skills", "generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions"] },
];
/* where on the path to start */
export const STAGES = [
  { k: "new", t: "new to AI", at: 0 },
  { k: "using", t: "using AI already", at: 1 },
  { k: "deep", t: "ready to go deeper", at: 2 },
];
