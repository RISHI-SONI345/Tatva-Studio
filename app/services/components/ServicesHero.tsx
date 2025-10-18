'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/components/motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ServicesHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Stagger text lines
      gsap.fromTo(
        '.svc-hero-line',
        {
          y: 24,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: 'power3.out',
        }
      )

      // Subtle background animation
      gsap.to('.svc-hero-bg', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section 
      ref={containerRef}
      className="relative py-20 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden"
    >
      {/* Background */}
      <div className="svc-hero-bg absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-blue-100/20 to-purple-100/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 className="svc-hero-line text-4xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6">
            Services
          </h1>

          {/* Subtitle */}
          <p className="svc-hero-line text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            We build production-ready Mobile, Web, and AI systems for non-tech teams in India.
          </p>

          {/* Feature highlights */}
          <div className="svc-hero-line flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Fast delivery
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Measurable outcomes
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
              Clean handoffs
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200/30 rounded-full blur-xl"></div>
    </section>
  )
}
