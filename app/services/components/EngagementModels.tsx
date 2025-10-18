'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { ENGAGEMENTS } from '../../../data/services'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function EngagementModels() {
  const containerRef = useReveal({
    selector: '.engagement-item',
    stagger: 0.2,
    y: 30,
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
              How we work together
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible engagement models to match your project needs and working style.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ENGAGEMENTS.map((engagement, index) => (
              <Card 
                key={engagement.name}
                className="engagement-item group hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white text-2xl">
                        {engagement.icon}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-display">
                      {engagement.name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Best for:</h4>
                      <p className="text-gray-600 text-sm">
                        {engagement.bestFor}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">How it works:</h4>
                      <p className="text-gray-600 text-sm">
                        {engagement.notes}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 max-w-4xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Need a custom approach?
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Every project is unique. We can create a custom engagement model that fits your specific needs, 
                timeline, and budget. Let's discuss what works best for your situation.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Flexible payment terms
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  Weekly progress updates
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                  Direct team access
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
