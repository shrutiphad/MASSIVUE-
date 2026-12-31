/* Links and small shared values. CAL is MASSIVUE's HubSpot booking page, the same one massivue.com uses. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const ACADEMY = "https://massivue-academy-final-version.vercel.app";
export const COURSES = `${ACADEMY}/courses`;
export const PRIVACY = "https://massivue.com/privacy-policy";
export const CAL = "https://meetings.hubspot.com/sajoshi?utm_source=ai-fluency-test";
export const HELLO = "hello@massivue.com";
export const STORE = "massivue-fluency-6";
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;
/* Where website visitors give their email: "after" question 10, or "before" question 1. People from a private link never see the form */
export const FORM = "after";
export const SOURCES = ["website", "email", "onepager", "deck", "share"];

/* one colour and one short name for each skill */
export const COLOR = { knowledge: "#9A7FE8", safe: "#5BBF7E", daily: "#35B6CB", checking: "#FACF4B", growth: "#F5873D" };
/* the pale version, used behind text: dark ink on it is always easy to read */
export const TINT = { knowledge: "#E8E1FB", safe: "#D8F2DF", daily: "#D3F0F4", checking: "#FDF3CB", growth: "#FFE4CD" };
export const tone = (skill) => ({ "--c": COLOR[skill], "--t": TINT[skill] });
/* on the result, good is always orange and "fix first" is always green, whichever skill it is about */
export const WELL = "growth", FIX = "safe";
export const SHORT = { knowledge: "Knowledge", safe: "Safety", daily: "Daily use", checking: "Checking", growth: "Growth" };
