/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['dashboard.localhost'],
  // never package private files with the app
  // these patterns match anywhere in a path: a plain data/** would also remove the gcp-metadata package Firebase needs
  outputFileTracingExcludes: {
    '/*': ['./generate_formats/**', './data/record-*', './data/content.json*', './data/uploads/**', './.env*', './*firebase-adminsdk*.json'],
  },
  experimental: {
    serverActions: { bodySizeLimit: '4mb' },
  },
}

export default nextConfig
