/* Course finder on /courses (v5, 28 Dec): two questions, both needed → four courses.
   c = button name, r = name in the results heading ("4 courses for sales and marketing").
   Each role has three separate lists of four: new to AI, using it already, going deeper.
   Neighbouring lists share one course at most, so every tap visibly changes the cards.
   The first course in a list is the one to start with. Slugs come from lib/courses.js.
   `node scripts/check-paths.mjs` checks the slugs, the counts and the overlap. */
export const FIELDS = [
  { k: "hr", c: "HR", r: "HR", lists: [
    ["ai-for-non-tech-professionals", "ai-in-business-work", "ai-change-management-upskilling-reskilling", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "applied-ai-hr-talent-management", "ai-project-management", "ai-business-strategy-canvas"],
    ["applied-ai-hr-talent-management", "ai-powered-program-delivery-management", "ai-for-business-executives-aibe", "digital-transformation-lead"]] },
  { k: "finance", c: "Finance", r: "finance", lists: [
    ["ai-for-non-tech-professionals", "ai-in-business-work", "green-finance-fundamentals", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-powered-financial-advisory", "total-economic-impact-of-ai", "sustainable-investment-in-practice"],
    ["ai-powered-financial-advisory", "certified-esg-risk-professional", "sustainable-lending-instruments-structuring", "ai-for-business-executives-aibe"]] },
  { k: "banking", c: "Banking", r: "banking", lists: [
    ["ai-in-business-work", "ai-for-non-tech-professionals", "green-finance-fundamentals", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-powered-service-professionals-financial-services", "ai-powered-banking-operations", "ai-project-management"],
    ["ai-powered-banking-operations", "certified-esg-risk-professional", "sustainable-lending-instruments-structuring", "digital-strategy-for-ai-business-success"]] },
  { k: "sales", c: "Sales and marketing", r: "sales and marketing", lists: [
    ["ai-for-non-tech-professionals", "ai-in-business-work", "ai-change-management-upskilling-reskilling", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-business-strategy-canvas", "ai-business-consulting", "total-economic-impact-of-ai"],
    ["total-economic-impact-of-ai", "digital-strategy-for-ai-business-success", "ai-for-business-executives-aibe", "digital-transformation-lead"]] },
  { k: "operations", c: "Operations", r: "operations", lists: [
    ["ai-in-business-work", "ai-for-non-tech-professionals", "ai-change-management-upskilling-reskilling", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-project-management", "ai-business-strategy-canvas", "ai-powered-program-delivery-management"],
    ["ai-powered-program-delivery-management", "total-economic-impact-of-ai", "digital-transformation-lead", "digital-strategy-for-ai-business-success"]] },
  { k: "projects", c: "Project delivery", r: "project delivery", lists: [
    ["ai-in-business-work", "ai-for-non-tech-professionals", "ai-change-management-upskilling-reskilling", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-project-management", "pragmatic-product-ownership", "ai-powered-program-delivery-management"],
    ["ai-powered-program-delivery-management", "building-ai-projects-real-world-ai-solutions", "total-economic-impact-of-ai", "digital-transformation-lead"]] },
  { k: "consulting", c: "Consulting", r: "consulting", lists: [
    ["ai-in-business-work", "ai-for-non-tech-professionals", "ai-change-management-upskilling-reskilling", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "ai-business-consulting", "ai-business-strategy-canvas", "ai-project-management"],
    ["ai-business-consulting", "total-economic-impact-of-ai", "digital-strategy-for-ai-business-success", "ai-for-business-executives-aibe"]] },
  { k: "tech", c: "Product and tech", r: "product and tech", lists: [
    ["ai-in-business-work", "ai-for-non-tech-professionals", "pragmatic-product-ownership", "generative-ai-prompt-engineering"],
    ["generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions", "ai-project-management", "sustainable-product-playbook"],
    ["building-ai-projects-real-world-ai-solutions", "systems-thinking-circular-product-design", "digital-transformation-lead", "digital-strategy-for-ai-business-success"]] },
  { k: "esg", c: "Sustainability", r: "sustainability", lists: [
    ["esg-sustainability-fundamentals", "sustainagility-fundamentals", "ai-enabled-innovation-green-skills", "ai-driven-sustainability-esg"],
    ["ai-driven-sustainability-esg", "sustainable-product-playbook", "sustainable-investment-in-practice", "ghg-carbon-management-professional"],
    ["ghg-carbon-management-professional", "certified-ai-powered-net-zero-consultant", "certified-esg-risk-professional", "systems-thinking-circular-product-design"]] },
  { k: "student", c: "I'm a student", r: "students", lists: [
    ["ai-for-non-tech-professionals", "esg-sustainability-fundamentals", "ai-enabled-innovation-green-skills", "ai-in-business-work"],
    ["ai-in-business-work", "generative-ai-prompt-engineering", "ai-business-strategy-canvas", "building-ai-projects-real-world-ai-solutions"],
    ["building-ai-projects-real-world-ai-solutions", "ai-project-management", "ai-business-consulting", "ghg-carbon-management-professional"]] },
];

/* level answered, role not yet */
export const ANYONE = [
  ["ai-for-non-tech-professionals", "ai-in-business-work", "ai-enabled-innovation-green-skills", "esg-sustainability-fundamentals"],
  ["generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions", "ai-project-management", "ghg-carbon-management-professional"],
  ["ai-for-business-executives-aibe", "digital-strategy-for-ai-business-success", "digital-transformation-lead", "certified-ai-powered-net-zero-consultant"],
];

/* t = button, d = the line that helps people place themselves, h = end of the results heading */
export const STAGES = [
  { k: "new", t: "New to AI", d: "I've hardly used it", h: "if you're new to AI" },
  { k: "using", t: "Using it already", d: "Emails, research, drafts", h: "if you already use AI" },
  { k: "deep", t: "Going deeper", d: "I want to specialise or lead", h: "if you want to go deeper" },
];

/* The four to show. Until the level is answered it is a mix across levels, so answering always changes it. */
export function pickCourses(role, stage) {
  const lists = role ? FIELDS.find((f) => f.k === role).lists : ANYONE;
  if (stage !== null) return lists[stage];
  return [lists[0][0], lists[1][role ? 1 : 0], lists[1][role ? 2 : 3], lists[2][role ? 3 : 1]];
}
