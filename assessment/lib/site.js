/* Links and small shared values. CAL is copied from ../../lib/site.js, because this app is deployed on its own. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const ACADEMY = "https://massivue-academy-final-version.vercel.app";
export const COURSES = `${ACADEMY}/courses`;
export const PRIVACY = "https://massivue.com/privacy-policy";
export const CAL = "https://calendly.com/ahemads-massivue/30min?utm_source=academy-site&utm_medium=website&utm_content=";
export const STORE = "massivue-fluency";
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
