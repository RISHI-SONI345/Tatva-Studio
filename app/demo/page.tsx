'use client'

import { useEffect, useState } from 'react'
import ScrollPhone from '../../components/animations/ScrollPhone'
import LoadingAnimation from '../../components/animations/LoadingAnimation'

export default function DemoPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Shorter loading time for demo
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <LoadingAnimation 
        texts={['SCROLL', 'PHONE', 'SHOWCASE']}
        duration={1500}
        onComplete={() => setIsLoading(false)}
      />
    )
  }

  return (
    <main className="relative">
      {/* Demo Header */}
      <section className="min-h-screen bg-[#EFEAE3] flex items-center justify-center">
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-display font-bold text-gray-900 mb-6">
            Scroll Phone Demo
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A scroll-driven showcase featuring a phone mockup with parallax side cards and animated orbital background.
          </p>
          <div className="text-sm text-gray-500">
            <p>Scroll down to experience the showcase</p>
            <div className="mt-4 animate-bounce">
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Phone Showcase */}
      <ScrollPhone />

      {/* Demo Footer */}
      <section className="min-h-screen bg-[#EFEAE3] flex items-center justify-center">
        <div className="text-center max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
            Demo Complete
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            This is the scroll-driven phone showcase component. When ready, it will be integrated into the main homepage.
          </p>
          <div className="space-y-4 text-sm text-gray-500">
            <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Hand-phone overlay: Working</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Parallax side cards: Working</span>
            </div>
            {/* <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Orbital background: Working</span>
            </div> */}
            {/* <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Video content: Placeholder (no video file yet)</span>
            </div> */}
          </div>
        </div>
      </section>
    </main>
  )
}
