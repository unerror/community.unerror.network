/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emit a self-contained server bundle (server.js + minimal node_modules) so the
  // container image stays small and doesn't need the full dep tree at runtime.
  output: "standalone",
};

export default nextConfig;
