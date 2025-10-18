'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, initializeGSAP } from '../../lib/gsap'

interface LoadingAnimationProps {
  texts: string[]
  duration?: number
  onComplete?: () => void
  showProgress?: boolean
}

export default function LoadingAnimation({ 
  texts, 
  duration = 4200, 
  onComplete,
  showProgress = true
}: LoadingAnimationProps) {
  const loaderRef = useRef<HTMLDivElement>(null)
  const textRefs = useRef<(HTMLHeadingElement | null)[]>([])
  const progressRef = useRef<HTMLDivElement>(null)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  useEffect(() => {
    if (!loaderRef.current) return

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available in LoadingAnimation, showing static content');
      return;
    }

    try {
      const ctx = gsap.context(() => {
      // Animate each text element sequentially
      textRefs.current.forEach((text, index) => {
        if (text) {
          gsap.fromTo(text, 
            { opacity: 0, y: 20 },
            { 
              opacity: 1, 
              y: 0,
              duration: 0.8,
              delay: index * 0.5,
              ease: "power2.out",
              onStart: () => setCurrentTextIndex(index)
            }
          )
        }
      })

      // Progress bar animation
      if (showProgress && progressRef.current) {
        gsap.fromTo(progressRef.current, 
          { width: '0%' },
          { 
            width: '100%', 
            duration: duration / 1000,
            ease: "none"
          }
        )
      }

      // Hide loader after duration
      gsap.delayedCall(duration / 1000, () => {
        gsap.to(loaderRef.current, {
          y: '-100%',
          duration: 0.7,
          ease: "power2.inOut",
          onComplete
        })
      })
    }, loaderRef)

    return () => {
      try {
        ctx.revert()
      } catch (error) {
        console.error('LoadingAnimation cleanup failed:', error);
      }
    }
    } catch (error) {
      console.error('LoadingAnimation GSAP setup failed:', error);
    }
  }, [duration, onComplete, showProgress])

  return (
    <div 
      ref={loaderRef}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50"
    >
      {/* Logo/Brand */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-white">
          Tattva
        </h1>
      </div>

      {/* Loading Texts */}
      <div className="relative h-20 flex items-center justify-center mb-8">
        {texts.map((text, index) => (
          <h2 
            key={index}
            ref={el => textRefs.current[index] = el}
            className={`absolute text-2xl md:text-4xl font-display font-medium transition-all duration-500 ${
              index === currentTextIndex 
                ? 'text-white opacity-100' 
                : 'text-gray-500 opacity-0'
            }`}
          >
            {text}
          </h2>
        ))}
      </div>

      {/* Progress Bar */}
      {showProgress && (
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div 
            ref={progressRef}
            className="h-full bg-gradient-to-r from-[#FE320A] to-[#fe3f0a] rounded-full"
          />
        </div>
      )}

      {/* Loading Dots */}
      <div className="flex space-x-2 mt-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-white rounded-full animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  )
}
