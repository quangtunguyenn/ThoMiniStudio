import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: __dirname },
  experimental: { inlineCss: true }, // CSS nằm sẵn trong HTML nên chữ và ảnh đầu trang hiện sớm hơn
  images: { unoptimized: true }, // ảnh đã nén sẵn bằng "npm run images"
  async headers() {
    return [
      // Tên file có mã băm nội dung nên lưu được vĩnh viễn
      { source: '/img/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/:file(favicon.ico|favicon-16x16.png|favicon-32x32.png|icon-192.png|apple-touch-icon.png|og.jpg)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};

export default config;
