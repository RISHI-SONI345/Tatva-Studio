'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Badge } from '../../../components/ui/badge'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type Service } from '../../../data/services'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!cardRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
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
  }, [prefersReducedMotion])

  return (
    <Card 
      ref={cardRef}
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl"
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <CardTitle className="text-2xl font-display font-bold text-gray-900 mb-2">
              {service.name}
            </CardTitle>
            <p className="text-gray-600 leading-relaxed">
              {service.who_for}
            </p>
          </div>
          
          {/* Media placeholder */}
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center ml-4">
            <span className="text-white text-2xl">
              {service.slug === 'mobile' && '📱'}
              {service.slug === 'web' && '🌐'}
              {service.slug === 'ai' && '🤖'}
            </span>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {service.tech.map((tech) => (
            <Badge 
              key={tech}
              variant="outline" 
              className="text-xs"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        {/* Key Outcomes */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">Key Outcomes:</h4>
          <ul className="space-y-2">
            {service.outcomes.map((outcome, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span className="text-gray-600 text-sm leading-relaxed">
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div>
            <div className="text-xs text-gray-500 mb-1">Timeline</div>
            <div className="text-sm font-semibold text-gray-900">
              {service.timeline_weeks.MVP[0]}-{service.timeline_weeks.MVP[1]} weeks
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Investment</div>
            <div className="text-sm font-semibold text-gray-900">
              ₹{service.price_inr_lakh.MVP[0]}L - ₹{service.price_inr_lakh.MVP[1]}L
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
