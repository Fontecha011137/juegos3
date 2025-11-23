import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",       // para exportar como sitio estático
  distDir: "dist",        // carpeta de salida
};

export default nextConfig;
