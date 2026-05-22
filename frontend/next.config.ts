/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 이 설정을 추가하면 정적 HTML 파일들로 변환됩니다.
  images: {
    unoptimized: true,
  },
}
module.exports = nextConfig
