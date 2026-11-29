import type { NextConfig } from "next";

// "standalone" laver en lille server (server.js), som Docker-imaget kører.
const nextConfig: NextConfig = { output: "standalone" };

export default nextConfig;
