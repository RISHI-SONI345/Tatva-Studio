'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent } from '../../../../components/ui/card'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../../data/work'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_QuoteProps {
  caseStudy: CaseStudy
}

export default function CS_Quote({ caseStudy }: CS_QuoteProps) {
  const containerRef = useReveal({
    selector: '.cs-quote-content',
    stagger: 0.3,
    y: 40,
  })
  const prefersReducedMotion = useReducedMotion()

  if (!caseStudy.quote) {
    return null
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-4xl mx-auto"
        >
          <Card className="cs-quote-content group hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                {/* Quote */}
                <blockquote className="text-2xl md:text-3xl font-display text-gray-900 mb-8 leading-relaxed">
                  "{caseStudy.quote.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center space-x-4">
                  {/* Avatar */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {caseStudy.quote.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">
                      {caseStudy.quote.author}
                    </div>
                    <div className="text-gray-600">
                      {caseStudy.quote.role}
                      {caseStudy.quote.company && `, ${caseStudy.quote.company}`}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
