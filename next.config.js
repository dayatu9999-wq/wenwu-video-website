/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ];
  },
  // SEO优化：静态页面配置
  exportPathMap: async function() {
    return {
      '/': { page: '/' },
      '/cases': { page: '/cases' },
      '/services': { page: '/services' },
      '/about': { page: '/about' },
      '/contact': { page: '/contact' },
    }
  },
  // 添加头部信息
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
