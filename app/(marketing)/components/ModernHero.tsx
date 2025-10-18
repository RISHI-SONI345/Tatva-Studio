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

export default function ModernHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shapesRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Animate shapes
      if (shapesRef.current?.children) {
        gsap.to(shapesRef.current.children, {
          rotation: 360,
          duration: 20,
          repeat: -1,
          ease: "none"
        })
      }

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
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#EFEAE3]"
    >
      {/* Animated Shapes */}
      <div ref={shapesRef} className="absolute right-0 top-1/4 w-[46vw] h-[36vw] pointer-events-none">
        <div className="absolute inset-0 bg-[#FE320A] rounded-l-full blur-sm opacity-60" />
        <div className="absolute w-[30vw] h-[30vw] bg-gradient-to-br from-[#FE320A] to-[#fe3f0a] rounded-full blur-2xl animate-pulse opacity-40" />
        <div className="absolute w-[30vw] h-[30vw] bg-gradient-to-br from-[#FE320A] to-[#fe3f0a] rounded-full blur-2xl animate-pulse opacity-30" 
             style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Headlines */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gray-900 mb-6">
            <div className="hero-line">Build once.</div>
            <div className="hero-line">Ship fast.</div>
          </h1>
          
          <h2 className="hero-line text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-[#FE320A] mb-8">
            Win with apps, web, and AI.
          </h2>

          {/* Subline */}
          <p className="hero-line text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-4 bg-[#FE320A] hover:bg-[#fe3f0a] text-white">
              <Link href="/book">Book a free 20-min consult</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 border-[#FE320A] text-[#FE320A] hover:bg-[#FE320A] hover:text-white">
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
