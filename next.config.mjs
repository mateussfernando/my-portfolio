/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // o site é todo estático: o build gera a pasta out, que a Cloudflare publica
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
