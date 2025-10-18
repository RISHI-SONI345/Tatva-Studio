'use client'

import { useEffect, useRef } from 'react'
import { gsap, initializeGSAP } from '../../lib/gsap'

interface ScrollingTextProps {
  texts: string[]
  speed?: number
  pauseOnHover?: boolean
  className?: string
}

export default function ScrollingText({ 
  texts, 
  speed = 10, 
  pauseOnHover = true,
  className = ""
}: ScrollingTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available in ScrollingText, showing static content');
      return;
    }

    try {
      const ctx = gsap.context(() => {
        const children = containerRef.current?.children
        if (!children) return

        // Create infinite scrolling animation
        animationRef.current = gsap.to(children, {
          x: '-100%',
          duration: speed,
          repeat: -1,
          ease: 'none'
        })
      }, containerRef)

      return () => {
        try {
          ctx.revert()
          if (animationRef.current) {
            animationRef.current.kill()
          }
        } catch (error) {
          console.error('ScrollingText cleanup failed:', error);
        }
      }
    } catch (error) {
      console.error('ScrollingText GSAP setup failed:', error);
    }
  }, [speed])

  const handleMouseEnter = () => {
    if (pauseOnHover && animationRef.current && gsap) {
      try {
        animationRef.current.pause()
      } catch (error) {
        console.error('ScrollingText pause failed:', error);
      }
    }
  }

  const handleMouseLeave = () => {
    if (pauseOnHover && animationRef.current && gsap) {
      try {
        animationRef.current.resume()
      } catch (error) {
        console.error('ScrollingText resume failed:', error);
      }
    }
  }

  return (
    <section className={`min-h-screen bg-[#EFEAE3] flex items-center overflow-hidden ${className}`}>
      <div 
        ref={containerRef}
        className="flex whitespace-nowrap"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center whitespace-nowrap">
            {texts.map((text, j) => (
              <div key={j} className="flex items-center">
                <h1 className="text-6xl md:text-8xl lg:text-9xl inline-block mx-8 font-display font-bold text-gray-900">
                  {text}
                </h1>
                {j < texts.length - 1 && (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FE320A] rounded-full mx-8" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
