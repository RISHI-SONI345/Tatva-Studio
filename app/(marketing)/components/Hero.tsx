'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '../../../components/ui/button'
import { useReducedMotion } from './motion/useReducedMotion'
import Link from 'next/link'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Stagger text lines
      gsap.fromTo(
        '.hero-line',
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
        }
      )

      // Parallax background
      gsap.to('.hero-image', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // CTA micro-bounce
      gsap.fromTo(
        '.hero-cta',
        {
          scale: 0.95,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          delay: 1.2,
          ease: 'back.out(1.7)',
        }
      )
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50"
    >
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div className="hero-image absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20">
          {/* Placeholder for hero-reel.webm - replace with actual video */}
          <div className="w-full h-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
            <div className="text-white/30 text-8xl md:text-9xl font-display font-black tracking-wider select-none">
              TATTVA
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Headlines */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gray-900 mb-6">
            <div className="hero-line">Build once.</div>
            <div className="hero-line">Ship fast.</div>
          </h1>
          
          <h2 className="hero-line text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-blue-600 mb-8">
            Win with apps, web, and AI.
          </h2>

          {/* Subline */}
          <p className="hero-line text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-4">
              <Link href="/book">Book a free 20-min consult</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
              <Link href="/work">See our work</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}
