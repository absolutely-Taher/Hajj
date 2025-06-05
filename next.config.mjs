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
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dcgq0qrza/image/upload/**/Igatha/Public/Products/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
