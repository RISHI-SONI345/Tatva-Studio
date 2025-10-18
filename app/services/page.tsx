import { Metadata } from 'next'
import ServicesPageClient from './ServicesPageClient'

export const metadata: Metadata = {
  title: 'Services — Tattva',
  description: 'Mobile (Flutter), Web (Next.js), and AI prototypes for non-tech teams in India—fast delivery, measurable outcomes, clean handoffs.',
  keywords: ['mobile apps', 'web development', 'AI automation', 'Flutter', 'Next.js', 'India', 'SMB', 'services', 'consulting'],
  authors: [{ name: 'Tattva' }],
  creator: 'Tattva',
  publisher: 'Tattva',
  metadataBase: new URL('https://tattva.studio'),
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services — Tattva',
    description: 'Mobile (Flutter), Web (Next.js), and AI prototypes for non-tech teams in India—fast delivery, measurable outcomes, clean handoffs.',
    url: 'https://tattva.studio/services',
    siteName: 'Tattva',
    images: [
      {
        url: '/og-services.jpg',
        width: 1200,
        height: 630,
        alt: 'Tattva Services - Mobile, Web, and AI Development',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Tattva',
    description: 'Mobile (Flutter), Web (Next.js), and AI prototypes for non-tech teams in India—fast delivery, measurable outcomes, clean handoffs.',
    images: ['/og-services.jpg'],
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

export default function ServicesPage() {
  return <ServicesPageClient />
}
