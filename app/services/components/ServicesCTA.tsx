'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '../../../components/ui/button'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import Link from 'next/link'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ServicesCTA() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Background gradient sweep
      gsap.fromTo(
        '.services-cta-bg',
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          },
        }
      )

      // Content reveal
      gsap.fromTo(
        '.services-cta-content',
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Confetti animation (only if not reduced motion)
      if (!prefersReducedMotion) {
        gsap.fromTo(
          '.confetti',
          {
            scale: 0,
            rotation: 0,
          },
          {
            scale: 1,
            rotation: 360,
            duration: 0.6,
            delay: 0.8,
            ease: 'back.out(1.7)',
            stagger: 0.1,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 70%',
              end: 'bottom 30%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section 
      ref={containerRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background gradient sweep */}
      <div className="services-cta-bg absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 transform origin-left"></div>
      
      {/* Confetti elements */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="confetti absolute w-3 h-3 bg-yellow-400 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="services-cta-content text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Ready to build with Tattva?
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let's discuss your project and create a solution that drives real business outcomes. 
            Book a free consultation to get started.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-4 bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/book">Book a free 20-min consult</Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>

          <div className="mt-12 text-blue-100">
            <p className="text-sm">
              No commitment required • Free consultation • Quick turnaround
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
