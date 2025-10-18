'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../../data/work'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_OverviewProps {
  caseStudy: CaseStudy
}

export default function CS_Overview({ caseStudy }: CS_OverviewProps) {
  const containerRef = useReveal({
    selector: '.cs-overview-card',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Project Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the challenge, our approach, and the results achieved.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Problem */}
            <Card className="cs-overview-card">
              <CardHeader>
                <CardTitle className="text-xl font-display text-red-600 flex items-center">
                  <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    1
                  </span>
                  The Problem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {caseStudy.problem}
                </p>
              </CardContent>
            </Card>

            {/* Approach */}
            <Card className="cs-overview-card">
              <CardHeader>
                <CardTitle className="text-xl font-display text-blue-600 flex items-center">
                  <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    2
                  </span>
                  Our Approach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {caseStudy.approach.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-600 text-sm leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Outcome */}
            <Card className="cs-overview-card">
              <CardHeader>
                <CardTitle className="text-xl font-display text-green-600 flex items-center">
                  <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    3
                  </span>
                  The Outcome
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {caseStudy.outcome.bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-600 text-sm leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Key Metrics */}
                {caseStudy.outcome.metrics && (
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Metrics:</h4>
                    <div className="space-y-2">
                      {caseStudy.outcome.metrics.map((metric, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{metric.label}:</span>
                          <span className="text-sm font-semibold text-green-600">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
