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
  // these two projects were renamed to match the company profile
  async redirects() {
    return [
      { source: '/projects/sky-tower-office-demolition', destination: '/projects/dubai-south', permanent: false },
      { source: '/projects/dubai-south-office-furniture', destination: '/projects/sky-tower', permanent: false },
    ]
  },
  experimental: {
    serverActions: { bodySizeLimit: '4mb' },
  },
}

export default nextConfig
