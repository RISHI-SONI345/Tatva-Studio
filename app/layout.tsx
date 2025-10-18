import type { Metadata } from 'next'
import { Inter, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tattva — Apps, Web & AI for Non-Tech Businesses in India',
  description: 'We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.',
  keywords: ['mobile apps', 'web development', 'AI automation', 'Flutter', 'Next.js', 'India', 'SMB', 'business software'],
  authors: [{ name: 'Tattva' }],
  creator: 'Tattva',
  publisher: 'Tattva',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tattva.studio'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Tattva — Apps, Web & AI for Non-Tech Businesses in India',
    description: 'We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.',
    url: 'https://tattva.studio',
    siteName: 'Tattva',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Tattva - Apps, Web & AI for Non-Tech Businesses',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tattva — Apps, Web & AI for Non-Tech Businesses in India',
    description: 'We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.',
    images: ['/og-image.jpg'],
    creator: '@tattva_studio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
