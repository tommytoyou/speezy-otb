/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'content.app-sources.com',
      },
      {
        protocol: 'https',
        hostname: 'open.spotify.com',
      },
    ],
  },
}

export default nextConfig
