'use client'

import { useEffect, useState } from 'react'
import HeroSection from '../components/animations/HeroSection'
import ScrollingText from '../components/animations/ScrollingText'
import InteractiveGallery from '../components/animations/InteractiveGallery'
import LoadingAnimation from '../components/animations/LoadingAnimation'
import GooeyBlob from '../components/animations/GooeyBlob'
import { Button } from '../components/ui/button'
import Link from 'next/link'

// Your actual project data
const galleryItems = [
  {
    id: '1',
    title: 'Employee Management System',
    description: 'Reduced site delays & paperwork for a civil engineering firm',
    image: '/media/work/ems-cover.webp',
    link: '/work/ems-civil',
    category: 'Web App'
  },
  {
    id: '2',
    title: 'Distraction Tracker App',
    description: 'Improved study focus for an Indian institute\'s student cohort',
    image: '/media/work/focus-cover.webp',
    link: '/work/focus-tracker',
    category: 'Mobile App'
  },
  {
    id: '3',
    title: 'E-commerce Platform',
    description: 'Launched online marketplace for local artisans with 300% sales growth',
    image: '/media/work/ecommerce-cover.webp',
    link: '/work/ecommerce-platform',
    category: 'Website'
  },
  {
    id: '4',
    title: 'AI Customer Support Bot',
    description: 'Automated 80% of customer queries with AI-powered chatbot',
    image: '/media/work/chatbot-cover.webp',
    link: '/work/ai-chatbot',
    category: 'AI/Automation'
  }
]

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Shorter loading time for better UX
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <LoadingAnimation 
        texts={['BUILD', 'ONCE', 'SHIP FAST']}
        duration={2000}
        onComplete={() => setIsLoading(false)}
      />
    )
  }

  return (
    <main className="relative">
      {/* Hero Section */}
      <HeroSection 
        title="BUILD ONCE. SHIP FAST."
        subtitle="We design & build production-ready software for non-tech teams"
      />

      {/* Scrolling Text */}
      <ScrollingText 
        texts={['FLUTTER APPS', 'NEXT.JS SITES', 'AI WORKFLOWS']}
        speed={15}
      />

      {/* Interactive Gallery */}
      <InteractiveGallery 
        items={galleryItems}
        title="Work that moves the needle"
        subtitle="Real projects, real results. See how we've helped non-tech businesses transform their operations with custom software."
      />

      {/* Services Section */}
      <GooeyBlob 
        color="default"
        size="large"
        duration={8}
      >
        <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
          Apps, Web & AI
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          We specialize in Flutter mobile apps, Next.js web applications, and AI automation workflows that deliver measurable business outcomes.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            Flutter Apps
          </span>
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            Next.js Sites
          </span>
          <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
            AI Workflows
          </span>
          <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
            Fast Delivery
          </span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-[#FE320A] hover:bg-[#fe3f0a] text-white">
            <Link href="/services">View Services</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-[#FE320A] text-[#FE320A] hover:bg-[#FE320A] hover:text-white">
            <Link href="/book">Book Consultation</Link>
          </Button>
        </div>
      </GooeyBlob>

      {/* Process Section */}
      <ScrollingText 
        texts={['DISCOVER', 'DESIGN', 'BUILD', 'SHIP']}
        speed={12}
        className="bg-gray-50"
      />

      {/* Final CTA */}
      <GooeyBlob 
        color="blue"
        size="default"
        duration={6}
      >
        <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
          Ready to Build Something Amazing?
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Let's turn your business idea into a digital reality. Book a free 20-minute consultation and discover what's possible.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            <Link href="/book">Book a free 20-min consult</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
            <Link href="/work">See our work</Link>
          </Button>
        </div>
        <div className="mt-8 text-blue-100">
          <p className="text-sm">
            No commitment required • Free consultation • Quick turnaround
          </p>
        </div>
      </GooeyBlob>
    </main>
  )
}
