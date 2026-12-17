/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/catalogue.html", destination: "/courses", permanent: false },
      { source: "/catalogue", destination: "/courses", permanent: false },
    ];
  },
};
export default nextConfig;
