'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent } from '../../../../components/ui/card'
import { Badge } from '../../../../components/ui/badge'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { CASE_STUDIES, type CaseStudy } from '../../../../data/work'
import Link from 'next/link'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_NextProjectProps {
  currentCaseStudy: CaseStudy
}

export default function CS_NextProject({ currentCaseStudy }: CS_NextProjectProps) {
  const containerRef = useReveal({
    selector: '.cs-next-card',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  // Find related projects (same category or industry)
  const relatedProjects = CASE_STUDIES
    .filter(study => 
      study.slug !== currentCaseStudy.slug && 
      (study.category === currentCaseStudy.category || study.industry === currentCaseStudy.industry)
    )
    .slice(0, 2)

  if (relatedProjects.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              More Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore other projects in similar categories or industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {relatedProjects.map((project) => (
              <Card 
                key={project.slug}
                className="cs-next-card group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                <Link href={`/work/${project.slug}`}>
                  <div className="relative aspect-video overflow-hidden">
                    {/* Placeholder for cover image */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="text-white text-xl font-bold text-center p-4">
                        {project.title}
                      </div>
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-900">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-display font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {project.client} • {project.industry}
                    </p>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {project.summary}
                    </p>
                    
                    {project.outcomeMetric && (
                      <div className="mb-4">
                        <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          ✓ {project.outcomeMetric}
                        </div>
                      </div>
                    )}

                    <div className="text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors">
                      View Case Study →
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          {/* View All Projects Link */}
          <div className="text-center mt-12">
            <Link 
              href="/work"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
