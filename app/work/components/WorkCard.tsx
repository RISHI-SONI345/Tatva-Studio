'use client'

import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent } from '../../../components/ui/card'
import { Badge } from '../../../components/ui/badge'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../data/work'
import Link from 'next/link'
import Image from 'next/image'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface WorkCardProps {
  caseStudy: CaseStudy
  index: number
}

export default function WorkCard({ caseStudy, index }: WorkCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Initial reveal animation
      gsap.fromTo(
        cardRef.current,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Hover animations
      const handleMouseEnter = () => {
        gsap.to(cardRef.current, {
          y: -8,
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      const handleMouseLeave = () => {
        gsap.to(cardRef.current, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      cardRef.current?.addEventListener('mouseenter', handleMouseEnter)
      cardRef.current?.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        cardRef.current?.removeEventListener('mouseenter', handleMouseEnter)
        cardRef.current?.removeEventListener('mouseleave', handleMouseLeave)
      }
    }, cardRef)

    return () => {
      ctx.revert()
    }
  }, [index, prefersReducedMotion])

  return (
    <Card 
      ref={cardRef}
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl"
      data-flip-id={`work-card-${caseStudy.slug}`}
    >
      <Link href={`/work/${caseStudy.slug}`}>
        <div className="relative aspect-video overflow-hidden">
          {/* Cover Image */}
          <div className="relative w-full h-full">
            {/* Placeholder for cover image - replace with actual image */}
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <div className="text-white text-2xl font-bold text-center p-4">
                {caseStudy.title}
              </div>
            </div>
            
            {/* Video overlay on hover */}
            {caseStudy.cover.loop && isHovered && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1"></div>
                </div>
              </div>
            )}
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-white/90 text-gray-900">
              {caseStudy.category}
            </Badge>
          </div>

          {/* Year Badge */}
          <div className="absolute top-4 right-4">
            <Badge variant="outline" className="bg-white/90 text-gray-900 border-white/50">
              {caseStudy.year}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6">
          {/* Title and Client */}
          <div className="mb-3">
            <h3 className="text-xl font-display font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
              {caseStudy.title}
            </h3>
            <p className="text-sm text-gray-600">
              {caseStudy.client} • {caseStudy.industry}
            </p>
          </div>

          {/* Summary */}
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {caseStudy.summary}
          </p>

          {/* Outcome Metric */}
          {caseStudy.outcomeMetric && (
            <div className="mb-4">
              <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                ✓ {caseStudy.outcomeMetric}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {caseStudy.tech.slice(0, 3).map((tech) => (
                <Badge 
                  key={tech}
                  variant="outline" 
                  className="text-xs px-2 py-1"
                >
                  {tech}
                </Badge>
              ))}
              {caseStudy.tech.length > 3 && (
                <Badge variant="outline" className="text-xs px-2 py-1">
                  +{caseStudy.tech.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* View Case Study Link */}
          <div className="text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors">
            View Case Study →
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
