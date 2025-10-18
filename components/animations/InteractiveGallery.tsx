'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, initializeGSAP } from '../../lib/gsap'
import { Button } from '../ui/button'
import Link from 'next/link'

interface GalleryItem {
  id: string
  title: string
  description?: string
  image: string
  link?: string
  category?: string
}

interface InteractiveGalleryProps {
  items: GalleryItem[]
  title?: string
  subtitle?: string
}

export default function InteractiveGallery({ 
  items, 
  title = "Selected Work",
  subtitle = "Real business outcomes for non-tech teams"
}: InteractiveGalleryProps) {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null)
  const fixedImageRef = useRef<HTMLDivElement>(null)
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available in InteractiveGallery, showing static content');
      return;
    }

    try {
      const ctx = gsap.context(() => {
        // Animate overlays on hover
        overlayRefs.current.forEach((overlay, index) => {
          if (overlay) {
            gsap.set(overlay, { y: '-100%' })
          }
        })

        // Animate items on scroll
        gsap.fromTo('.gallery-item', 
          { y: 50, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%"
          }
        }
      )
    }, containerRef)

    return () => {
      try {
        ctx.revert()
      } catch (error) {
        console.error('InteractiveGallery cleanup failed:', error);
      }
    }
    } catch (error) {
      console.error('InteractiveGallery GSAP setup failed:', error);
    }
  }, [])

  const handleMouseEnter = (image: string, index: number) => {
    setHoveredImage(image)
    
    if (!gsap) return;
    
    try {
      // Animate overlay
      if (overlayRefs.current[index]) {
        gsap.to(overlayRefs.current[index], {
          y: 0,
          duration: 0.25,
          ease: "power2.out"
        })
      }

      // Show fixed image
      if (fixedImageRef.current) {
        gsap.set(fixedImageRef.current, { 
          display: 'block',
          backgroundImage: `url(${image})`
        })
        gsap.fromTo(fixedImageRef.current, 
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3 }
        )
      }
    } catch (error) {
      console.error('InteractiveGallery mouse enter animation failed:', error);
    }
  }

  const handleMouseLeave = (index: number) => {
    setHoveredImage(null)
    
    if (!gsap) return;
    
    try {
      // Animate overlay back
      if (overlayRefs.current[index]) {
        gsap.to(overlayRefs.current[index], {
          y: '-100%',
          duration: 0.25,
          ease: "power2.out"
        })
      }

      // Hide fixed image
      if (fixedImageRef.current) {
        gsap.to(fixedImageRef.current, {
          scale: 0.8,
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            if (fixedImageRef.current) {
              gsap.set(fixedImageRef.current, { display: 'none' })
            }
          }
        })
      }
    } catch (error) {
      console.error('InteractiveGallery mouse leave animation failed:', error);
    }
  }

  return (
    <section ref={containerRef} className="min-h-screen bg-[#EFEAE3] relative">
      {/* Header */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Fixed Image Preview */}
      <div 
        ref={fixedImageRef}
        className="fixed top-1/4 left-1/2 transform -translate-x-1/2 w-80 h-64 md:w-96 md:h-80 rounded-2xl bg-cover bg-center shadow-2xl z-50 hidden border-4 border-white"
      />

      {/* Gallery Items */}
      <div className="py-8">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="gallery-item h-32 w-full border-b border-gray-400/40 flex items-center px-8 cursor-pointer relative overflow-hidden group hover:bg-gray-50/50 transition-colors duration-300"
            onMouseEnter={() => handleMouseEnter(item.image, index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <div 
              ref={el => { overlayRefs.current[index] = el }}
              className="absolute inset-0 bg-[#FE320A]"
            />
            
            <div className="flex items-center justify-between w-full relative z-10">
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-display font-semibold group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h2>
                {item.description && (
                  <p className="text-sm md:text-base text-gray-600 group-hover:text-white/80 transition-colors duration-300 mt-1">
                    {item.description}
                  </p>
                )}
                {item.category && (
                  <span className="inline-block px-3 py-1 bg-gray-200 group-hover:bg-white/20 text-gray-700 group-hover:text-white text-xs rounded-full mt-2 transition-colors duration-300">
                    {item.category}
                  </span>
                )}
              </div>
              
              {item.link && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button asChild variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-[#FE320A]">
                    <Link href={item.link}>View Project</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 py-16 text-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/work">View all projects</Link>
        </Button>
      </div>
    </section>
  )
}
