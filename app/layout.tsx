import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ContentProvider } from '@/components/content-provider'
import { getContent } from '@/lib/content'

// always show the latest dashboard changes
export const dynamic = 'force-dynamic'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['500', '600', '700'],
  variable: '--font-heading'
});

export const metadata: Metadata = {
  title: 'STGC - Transport & General Contracting Company | Abu Dhabi, UAE',
  description: 'STGC delivers safe, efficient, and professional services in logistics, demolition, heavy transport, and industrial operations across the UAE.',
  keywords: ['transport', 'contracting', 'logistics', 'demolition', 'Abu Dhabi', 'UAE', 'construction', 'heavy transport', 'oil and gas'],
  metadataBase: new URL('https://www.stgcuae.com'),
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  openGraph: { images: ['/brand/share.jpg'], siteName: 'STGC', type: 'website' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-background">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ContentProvider content={await getContent()}>{children}</ContentProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
