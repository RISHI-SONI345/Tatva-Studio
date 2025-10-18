'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, initializeGSAP } from '../../lib/gsap'
import { Button } from '../ui/button'
import Link from 'next/link'

interface HeroSectionProps {
  title: string
  subtitle: string
  videoSrc?: string
  logo?: string
}

export default function HeroSection({ 
  title, 
  subtitle, 
  videoSrc, 
  logo 
}: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const shapesRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap || !ScrollTrigger) {
      console.warn('GSAP not available in HeroSection, showing static content');
      return;
    }

    try {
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

        // Animate title on scroll
        if (titleRef.current) {
          gsap.fromTo(titleRef.current, 
            { y: 100, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              duration: 1.5,
              ease: "power3.out",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top 80%"
              }
            }
          )
        }

        // Animate content
        if (contentRef.current) {
          gsap.fromTo(contentRef.current, 
            { y: 50, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              duration: 1,
              delay: 0.3,
              ease: "power2.out"
            }
          )
        }

        // Parallax effect for shapes
        if (shapesRef.current) {
          gsap.to(shapesRef.current, {
            y: -100,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          })
        }
      }, heroRef)

      return () => {
        try {
          ctx.revert()
        } catch (error) {
          console.error('HeroSection cleanup failed:', error);
        }
      }
    } catch (error) {
      console.error('HeroSection GSAP setup failed:', error);
    }
  }, [])

  return (
    <section ref={heroRef} className="min-h-screen bg-[#EFEAE3] relative overflow-hidden">
      {/* Main Content */}
      <div className="flex items-end justify-between h-[65vh] border-b border-black/20 pb-8 px-8">
        <div className="w-1/4">
          <h3 ref={contentRef} className="text-xl leading-6 text-gray-700">
            {subtitle}
          </h3>
        </div>
        <div className="text-right">
          <h1 ref={titleRef} className="text-6xl md:text-8xl lg:text-9xl leading-[0.8] font-display font-bold text-gray-900">
            {title}
          </h1>
        </div>
      </div>

      {/* Animated Shapes */}
      <div ref={shapesRef} className="absolute right-0 top-[65vh] w-[46vw] h-[36vw] pointer-events-none">
        <div className="absolute inset-0 bg-[#FE320A] rounded-l-full blur-sm opacity-60" />
        <div className="absolute w-[30vw] h-[30vw] bg-gradient-to-br from-[#FE320A] to-[#fe3f0a] rounded-full blur-2xl animate-pulse opacity-40" />
        <div className="absolute w-[30vw] h-[30vw] bg-gradient-to-br from-[#FE320A] to-[#fe3f0a] rounded-full blur-2xl animate-pulse opacity-30" 
             style={{ animationDelay: '1s' }} />
      </div>

      {/* Video or Content */}
      {videoSrc ? (
        <video 
          autoPlay 
          loop 
          muted 
          className="w-full mt-8 rounded-3xl"
          src={videoSrc}
        />
      ) : (
        <div className="w-full mt-8 rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 h-64 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-display font-semibold text-gray-700 mb-4">
              Build once. Ship fast.
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We design & build production-ready software for non-tech teams—Flutter apps, Next.js sites, and AI workflows that move business KPIs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/book">Book a free 20-min consult</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/work">See our work</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
