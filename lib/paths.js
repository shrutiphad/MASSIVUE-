/* Course finder on /courses (v4, 28 Dec): role buttons → four courses for that role.
   c = button name, r = name in the results heading ("4 courses for sales and marketing"). t and lead are from v3.
   One suggested path of four real courses per field, easiest first. Slugs come from lib/courses.js. */
export const FIELDS = [
  { k: "hr", c: "HR", r: "HR", t: "HR", p: ["ai-for-non-tech-professionals", "ai-change-management-upskilling-reskilling", "applied-ai-hr-talent-management", "ai-for-business-executives-aibe"] },
  { k: "finance", c: "Finance", r: "finance", t: "finance", p: ["ai-for-non-tech-professionals", "generative-ai-prompt-engineering", "ai-powered-financial-advisory", "ai-for-business-executives-aibe"] },
  { k: "banking", c: "Banking", r: "banking", t: "banking", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-powered-banking-operations", "digital-strategy-for-ai-business-success"] },
  { k: "sales", c: "Sales and marketing", r: "sales and marketing", t: "sales or marketing", p: ["ai-for-non-tech-professionals", "ai-in-business-work", "generative-ai-prompt-engineering", "digital-strategy-for-ai-business-success"] },
  { k: "operations", c: "Operations", r: "operations", t: "operations", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-powered-program-delivery-management", "digital-transformation-lead"] },
  { k: "projects", c: "Project delivery", r: "project delivery", t: "project delivery", p: ["ai-in-business-work", "ai-project-management", "ai-powered-program-delivery-management", "digital-transformation-lead"] },
  { k: "consulting", c: "Consulting", r: "consulting", t: "consulting", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-business-consulting", "digital-strategy-for-ai-business-success"] },
  { k: "tech", c: "Product and tech", r: "product and tech", t: "product or tech", p: ["ai-in-business-work", "generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions", "digital-transformation-lead"] },
  { k: "esg", c: "Sustainability", r: "sustainability", t: "sustainability", p: ["esg-sustainability-fundamentals", "ai-driven-sustainability-esg", "ghg-carbon-management-professional", "certified-ai-powered-net-zero-consultant"] },
  { k: "student", c: "I'm a student", r: "students", t: "a student", lead: "I'm", p: ["ai-for-non-tech-professionals", "ai-enabled-innovation-green-skills", "generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions"] },
];
/* where on the path to start */
export const STAGES = [
  { k: "new", t: "new to AI", at: 0 },
  { k: "using", t: "using AI already", at: 1 },
  { k: "deep", t: "ready to go deeper", at: 2 },
];
