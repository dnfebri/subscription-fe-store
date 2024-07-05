/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "magnercare-dev.s3.ap-southeast-1.amazonaws.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "magnercare-prod.s3.ap-southeast-1.amazonaws.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "magnercare-vercel.s3.ap-southeast-1.amazonaws.com",
        port: "",
      },
    ],
  },
  trailingSlash: true,
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ["id"],
    defaultLocale: "id",
    localeDetection: false,
  },
};

// const withPWA = require('next-pwa')({
//   dest: 'public'
// })

// module.exports = withPWA(nextConfig)
module.exports = nextConfig;
