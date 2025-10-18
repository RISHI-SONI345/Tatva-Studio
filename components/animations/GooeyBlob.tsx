'use client'

import { useEffect, useRef } from 'react'
import { gsap, initializeGSAP } from '../../lib/gsap'

interface GooeyBlobProps {
  color?: 'default' | 'blue' | 'purple' | 'green' | 'pink'
  size?: 'small' | 'default' | 'large'
  duration?: number
  children?: React.ReactNode
  className?: string
}

export default function GooeyBlob({ 
  color = 'default', 
  size = 'default', 
  duration = 6,
  children,
  className = ""
}: GooeyBlobProps) {
  const blobRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const colorClasses = {
    default: 'bg-gradient-to-br from-[#FE320A] to-[#fe3f0a]',
    blue: 'bg-gradient-to-br from-[#00d4ff] to-[#0099cc]',
    purple: 'bg-gradient-to-br from-[#8b5cf6] to-[#a855f7]',
    green: 'bg-gradient-to-br from-[#10b981] to-[#059669]',
    pink: 'bg-gradient-to-br from-[#ec4899] to-[#be185d]'
  }

  const sizeClasses = {
    small: 'w-64 h-64',
    default: 'w-80 h-80 md:w-96 md:h-96',
    large: 'w-[40vw] h-[40vw] md:w-[50vw] md:h-[50vw]'
  }

  useEffect(() => {
    if (!blobRef.current || !containerRef.current) return

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available in GooeyBlob, showing static content');
      return;
    }

    try {
      const ctx = gsap.context(() => {
        // Rotation animation
        gsap.to(blobRef.current, {
          rotation: 360,
          duration: duration,
          repeat: -1,
          ease: "none"
        })

        // Scale animation
        gsap.to(blobRef.current, {
          scale: 1.1,
          duration: duration / 2,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        })

        // Floating animation
        gsap.to(blobRef.current, {
          y: -20,
          duration: duration / 3,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        })

        // Parallax effect on scroll
        gsap.to(blobRef.current, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        })
      }, containerRef)

      return () => {
        try {
          ctx.revert()
        } catch (error) {
          console.error('GooeyBlob cleanup failed:', error);
        }
      }
    } catch (error) {
      console.error('GooeyBlob GSAP setup failed:', error);
    }
  }, [duration])

  return (
    <section ref={containerRef} className={`min-h-screen bg-[#EFEAE3] flex items-center justify-center relative overflow-hidden ${className}`}>
      {/* Content */}
      <div className="text-center z-10 relative max-w-4xl mx-auto px-4">
        {children || (
          <>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
              Your Content Here
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              This section demonstrates the gooey blob animation as a background element.
            </p>
          </>
        )}
      </div>
      
      {/* Animated Blob */}
      <div 
        ref={blobRef}
        className={`absolute rounded-full blur-3xl opacity-30 ${colorClasses[color]} ${sizeClasses[size]}`}
        style={{
          filter: 'blur(60px)',
        }}
      />
      
      {/* Additional smaller blobs for depth */}
      <div 
        className={`absolute rounded-full blur-2xl opacity-20 ${colorClasses[color]} ${sizeClasses[size]}`}
        style={{
          filter: 'blur(40px)',
          transform: 'translate(50px, 50px)'
        }}
      />
    </section>
  )
}
