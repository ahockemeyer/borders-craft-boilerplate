/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "borders.nyc3.cdn.digitaloceanspaces.com",
      },
    ],
  },
  // async redirects() {
  //   return [
  //     {
  //       source: "/admin",
  //       destination: "https://craft-boilerplate.ddev.site/admin",
  //       permanent: true,
  //     },
  //   ];
  // },
};

module.exports = nextConfig;
