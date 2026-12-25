/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Password sign-in for the invented test students. Never on the live site.
  env: { TEST_LOGIN: process.env.VERCEL_ENV === "production" ? "" : "on" },
};

export default nextConfig;
