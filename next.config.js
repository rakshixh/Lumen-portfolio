/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: { includePaths: [process.cwd()] },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

module.exports = nextConfig;
