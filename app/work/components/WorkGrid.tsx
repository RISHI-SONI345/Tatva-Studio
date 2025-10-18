'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../data/work'
import WorkCard from './WorkCard'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface WorkGridProps {
  caseStudies: CaseStudy[]
  isLoading?: boolean
}

export default function WorkGrid({ caseStudies, isLoading = false }: WorkGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Stagger animation for grid items
      gsap.fromTo(
        '.work-grid-item',
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, gridRef)

    return () => {
      ctx.revert()
    }
  }, [caseStudies, prefersReducedMotion])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 aspect-video rounded-lg mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (caseStudies.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-400 text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
        <p className="text-gray-600 mb-6">
          Try adjusting your filters to see more projects.
        </p>
      </div>
    )
  }

  return (
    <div 
      ref={gridRef}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {caseStudies.map((caseStudy, index) => (
        <div 
          key={caseStudy.slug}
          className="work-grid-item"
        >
          <WorkCard 
            caseStudy={caseStudy} 
            index={index}
          />
        </div>
      ))}
    </div>
  )
}
