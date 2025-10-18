'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '../../../../components/ui/button'
import { Badge } from '../../../../components/ui/badge'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../../data/work'
import Link from 'next/link'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_HeroProps {
  caseStudy: CaseStudy
}

export default function CS_Hero({ caseStudy }: CS_HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Stagger text lines
      gsap.fromTo(
        '.cs-hero-line',
        {
          y: 40,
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
      gsap.to('.cs-hero-bg', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // CTA animation
      gsap.fromTo(
        '.cs-hero-cta',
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
      {/* Background */}
      <div className="cs-hero-bg absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-blue-600/10 to-purple-600/10 flex items-center justify-center">
          {/* Placeholder for cover image - replace with actual image */}
          <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <div className="text-white/30 text-6xl font-bold text-center">
              {caseStudy.title}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Meta Info */}
          <div className="cs-hero-line flex flex-wrap justify-center items-center gap-4 mb-6">
            <Badge variant="secondary" className="bg-white/90 text-gray-900">
              {caseStudy.category}
            </Badge>
            <Badge variant="outline" className="bg-white/90 text-gray-900 border-white/50">
              {caseStudy.year}
            </Badge>
            <span className="text-gray-600 text-sm">
              {caseStudy.client} • {caseStudy.industry}
            </span>
          </div>

          {/* Title */}
          <h1 className="cs-hero-line text-4xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6">
            {caseStudy.title}
          </h1>

          {/* Summary */}
          <p className="cs-hero-line text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {caseStudy.summary}
          </p>

          {/* Outcome Metric */}
          {caseStudy.outcomeMetric && (
            <div className="cs-hero-line mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-700 text-lg font-semibold rounded-full">
                ✓ {caseStudy.outcomeMetric}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="cs-hero-line mb-12">
            <div className="flex flex-wrap justify-center gap-2">
              {caseStudy.tech.map((tech) => (
                <Badge 
                  key={tech}
                  variant="outline" 
                  className="bg-white/90 text-gray-900 border-white/50"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="cs-hero-cta">
            <Button asChild size="lg" className="text-lg px-8 py-4">
              <Link href="/book">Start a similar project</Link>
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
