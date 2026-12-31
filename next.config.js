/** @type {import('next').NextConfig} */
export default {
  /* empty at the root of its own link; "/assessment" when it moves to massivue.com/assessment */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  /* the PDF route reads its fonts and logo from disk */
  outputFileTracingIncludes: { "/api/report": ["./lib/server/fonts/*", "./public/logo_black.png"] },
};
