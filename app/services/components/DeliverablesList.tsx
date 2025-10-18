'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Badge } from '../../../components/ui/badge'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type Service } from '../../../data/services'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface DeliverablesListProps {
  service: Service
}

export default function DeliverablesList({ service }: DeliverablesListProps) {
  const containerRef = useReveal({
    selector: '.deliverable-item',
    stagger: 0.1,
    y: 20,
  })
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              What you get with {service.name}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete deliverables designed for non-tech teams to succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Deliverables List */}
            <div className="space-y-4">
              {service.deliverables.map((deliverable, index) => (
                <div 
                  key={index}
                  className="deliverable-item flex items-start p-4 bg-white rounded-lg shadow-sm border border-gray-100"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-blue-600 font-semibold text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium leading-relaxed">
                      {deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* What You Get Highlight */}
            <div className="deliverable-item">
              <Card className="h-full bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-xl font-display text-blue-900 flex items-center">
                    <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 text-white text-sm font-bold">
                      ✓
                    </span>
                    What you get
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <div>
                        <p className="font-semibold text-gray-900">Production-ready code</p>
                        <p className="text-sm text-gray-600">Clean, documented, and maintainable</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <div>
                        <p className="font-semibold text-gray-900">Complete documentation</p>
                        <p className="text-sm text-gray-600">Setup guides, API docs, and runbooks</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <div>
                        <p className="font-semibold text-gray-900">Team training</p>
                        <p className="text-sm text-gray-600">Hands-on sessions for your team</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <div>
                        <p className="font-semibold text-gray-900">3 months support</p>
                        <p className="text-sm text-gray-600">Bug fixes and minor updates included</p>
                      </div>
                    </div>
                  </div>

                  {/* Handover Badge */}
                  <div className="mt-6 pt-4 border-t border-blue-200">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      📋 Includes handover docs & runbook
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
