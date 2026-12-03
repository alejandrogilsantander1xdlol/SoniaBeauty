/** @type {import('next').NextConfig} */
const nextConfig = {
  // Maqueta: exportación estática (se puede abrir en cualquier hosting).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
