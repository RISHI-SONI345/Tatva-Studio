'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ProcessStep {
  id: string
  title: string
  description: string
  icon: string
}

const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    description: 'We dive deep into your business needs, goals, and constraints.',
    icon: '🔍',
  },
  {
    id: 'prototype',
    title: 'Prototype',
    description: 'Rapid prototyping to validate concepts before full development.',
    icon: '⚡',
  },
  {
    id: 'design',
    title: 'Design System',
    description: 'Create a cohesive design system that scales with your business.',
    icon: '🎨',
  },
  {
    id: 'build',
    title: 'Build',
    description: 'Development with clean code, best practices, and performance in mind.',
    icon: '🔨',
  },
  {
    id: 'qa',
    title: 'QA & Performance',
    description: 'Rigorous testing and optimization for production readiness.',
    icon: '✅',
  },
  {
    id: 'launch',
    title: 'Launch & Handoff',
    description: 'Smooth deployment and comprehensive handover documentation.',
    icon: '🚀',
  },
]

export default function ProcessPreview() {
  const containerRef = useReveal({
    selector: '.process-step',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // SVG path drawing animation
      const path = containerRef.current?.querySelector('.process-line') as SVGPathElement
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

      // Step reveal animation
      gsap.fromTo(
        '.process-step',
        {
          scale: 0.8,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Our proven process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From discovery to deployment, we follow a structured approach 
            that ensures your project succeeds every time.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="max-w-4xl mx-auto"
        >
          {/* Timeline SVG */}
          <div className="relative">
            <svg 
              className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full" 
              viewBox="0 0 2 100" 
              preserveAspectRatio="none"
            >
              <line
                className="process-line"
                x1="1" 
                y1="0" 
                x2="1" 
                y2="100"
                stroke="#3b82f6"
                strokeWidth="2"
                fill="none"
              />
            </svg>

            {/* Process steps */}
            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <ProcessStep key={step.id} step={step} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessStep({ step, index }: { step: ProcessStep; index: number }) {
  const isEven = index % 2 === 0

  return (
    <div className={`process-step flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Content */}
      <div className={`w-1/2 ${isEven ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="text-3xl mb-3">{step.icon}</div>
          <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">
            {step.title}
          </h3>
          <p className="text-gray-600">
            {step.description}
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
  )
}
