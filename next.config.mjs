const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'mazassumnida.wtf',
        port: '',
        pathname: '/api/v2/generate_badge/**',
      },
    ],
  }
};

export default nextConfig;
