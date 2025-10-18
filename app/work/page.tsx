import { Metadata } from 'next'
import WorkPageClient from './WorkPageClient'

export const metadata: Metadata = {
  title: 'Work — Tattva',
  description: 'Apps, web, and AI projects delivering measurable outcomes for non-tech businesses in India.',
  keywords: ['portfolio', 'case studies', 'web development', 'mobile apps', 'AI automation', 'India', 'SMB'],
  authors: [{ name: 'Tattva' }],
  creator: 'Tattva',
  publisher: 'Tattva',
  metadataBase: new URL('https://tattva.studio'),
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Work — Tattva',
    description: 'Apps, web, and AI projects delivering measurable outcomes for non-tech businesses in India.',
    url: 'https://tattva.studio/work',
    siteName: 'Tattva',
    images: [
      {
        url: '/og-work.jpg',
        width: 1200,
        height: 630,
        alt: 'Tattva Work Portfolio',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work — Tattva',
    description: 'Apps, web, and AI projects delivering measurable outcomes for non-tech businesses in India.',
    images: ['/og-work.jpg'],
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
}

export default function WorkPage() {
  return <WorkPageClient />
}