/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dokareklam.com",
      },
    ],
  },
};

module.exports = nextConfig;
