'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCountUp } from './motion/useCountUp'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface Metric {
  id: string
  value: number
  suffix: string
  label: string
  description: string
}

const metrics: Metric[] = [
  {
    id: 'projects',
    value: 10,
    suffix: '+',
    label: 'Projects Shipped',
    description: 'Production-ready applications delivered',
  },
  {
    id: 'lighthouse',
    value: 95,
    suffix: '',
    label: 'Lighthouse Score',
    description: 'Average performance across all projects',
  },
  {
    id: 'lcp',
    value: 2,
    suffix: 's',
    label: 'LCP on 4G',
    description: 'Fast loading on mobile networks',
  },
]

export default function MetricsStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Background color sweep animation
      gsap.fromTo(
        '.metrics-bg',
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      )

      // Stagger metric reveals
      gsap.fromTo(
        '.metric-item',
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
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
    <section 
      ref={containerRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background sweep */}
      <div className="metrics-bg absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transform origin-left"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Built for performance
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            We don't just build software—we build software that performs. 
            Every project meets our high standards for speed, reliability, and user experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {metrics.map((metric) => (
            <MetricItem key={metric.id} metric={metric} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MetricItem({ metric }: { metric: Metric }) {
  const countRef = useCountUp({
    end: metric.value,
    suffix: metric.suffix,
    duration: 2,
  })

  return (
    <div className="metric-item text-center">
      <div className="mb-4">
        <span 
          ref={countRef}
          className="text-5xl md:text-6xl font-display font-bold text-white"
        >
          {metric.value}{metric.suffix}
        </span>
      </div>
      
      <h3 className="text-xl font-semibold text-white mb-2">
        {metric.label}
      </h3>
      
      <p className="text-blue-100 text-sm">
        {metric.description}
      </p>
    </div>
  )
}
