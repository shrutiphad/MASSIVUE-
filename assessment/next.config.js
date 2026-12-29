/** @type {import('next').NextConfig} */
export default {
  /* empty at the root of its own link; "/assessment" when it moves to massivue.com/assessment */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
};
