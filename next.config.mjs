/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "text-bunny-apis.b-cdn.net",
        port: "",
        pathname: "/**/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
