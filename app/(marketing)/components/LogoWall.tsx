'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function LogoWall() {
  const containerRef = useReveal({
    selector: '.logo-item',
    stagger: 0.2,
    y: 20,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Hover effects for logos
      const logos = containerRef.current?.querySelectorAll('.logo-item')
      logos?.forEach((logo) => {
        logo.addEventListener('mouseenter', () => {
          gsap.to(logo, {
            scale: 1.05,
            filter: 'blur(0px)',
            duration: 0.3,
            ease: 'power2.out',
          })
        })

        logo.addEventListener('mouseleave', () => {
          gsap.to(logo, {
            scale: 1,
            filter: 'blur(1px)',
            duration: 0.3,
            ease: 'power2.out',
          })
        })
      })
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section 
      ref={containerRef}
      className="py-16 bg-white border-y border-gray-100"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gray-500 text-sm uppercase tracking-wider font-medium">
            Trusted by forward-thinking businesses
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
          {/* Placeholder logos - replace with actual client logos */}
          <div className="logo-item grayscale hover:grayscale-0 transition-all duration-300 filter blur-sm hover:blur-none">
            <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-gray-500 font-semibold">Client 1</span>
            </div>
          </div>
          
          <div className="logo-item grayscale hover:grayscale-0 transition-all duration-300 filter blur-sm hover:blur-none">
            <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-gray-500 font-semibold">Client 2</span>
            </div>
          </div>
          
          <div className="logo-item grayscale hover:grayscale-0 transition-all duration-300 filter blur-sm hover:blur-none">
            <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-gray-500 font-semibold">Client 3</span>
            </div>
          </div>
          
          <div className="logo-item grayscale hover:grayscale-0 transition-all duration-300 filter blur-sm hover:blur-none">
            <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-gray-500 font-semibold">Client 4</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
