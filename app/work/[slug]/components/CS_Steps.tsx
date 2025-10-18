'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../../data/work'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_StepsProps {
  caseStudy: CaseStudy
}

export default function CS_Steps({ caseStudy }: CS_StepsProps) {
  const containerRef = useReveal({
    selector: '.cs-step-item',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion || !caseStudy.steps) return

    const ctx = gsap.context(() => {
      // SVG path drawing animation
      const path = containerRef.current?.querySelector('.cs-steps-line') as SVGPathElement
      if (path) {
        const pathLength = path.getTotalLength()
        
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        })

        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        })
      }
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion, caseStudy.steps])

  if (!caseStudy.steps || caseStudy.steps.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How we approached this project from discovery to delivery.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* SVG Timeline */}
            <svg 
              className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full" 
              viewBox="0 0 2 100" 
              preserveAspectRatio="none"
            >
              <line
                className="cs-steps-line"
                x1="1" 
                y1="0" 
                x2="1" 
                y2="100"
                stroke="#3b82f6"
                strokeWidth="2"
                fill="none"
              />
            </svg>

            {/* Steps */}
            <div className="space-y-12">
              {caseStudy.steps.map((step, index) => (
                <div key={index} className={`cs-step-item flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                      <div className="flex items-center mb-3">
                        <span className="text-2xl mr-3">
                          {index === 0 && '🔍'}
                          {index === 1 && '⚡'}
                          {index === 2 && '🎨'}
                          {index === 3 && '🔨'}
                          {index === 4 && '✅'}
                          {index === 5 && '🚀'}
                        </span>
                        <h3 className="text-xl font-display font-semibold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-600">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>

                  {/* Spacer */}
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
