/** @type {import('next').NextConfig} */
const nextConfig = {
  // 정적 사이트로 내보냄 (Cloudflare Pages 무료 플랜에 그대로 올림)
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // PREVIEW=1 이면 상대 경로로 (미리보기용)
  assetPrefix: process.env.PREVIEW ? '.' : undefined,
};
export default nextConfig;
