'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useFlip } from '@/components/motion/useFlip'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { SERVICES, type Service } from '../../../data/services'
import ServiceCard from './ServiceCard'

// Register plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(Flip, ScrollTrigger)
}

interface ServiceTabsProps {
  onServiceChange?: (service: Service) => void
}

export default function ServiceTabs({ onServiceChange }: ServiceTabsProps) {
  const [activeService, setActiveService] = useState<Service>(SERVICES[0])
  const containerRef = useRef<HTMLDivElement>(null)
  const { doFlip } = useFlip(containerRef)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Initial reveal animation
      gsap.fromTo(
        '.service-tab-item',
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReducedMotion])

  const handleTabChange = (service: Service) => {
    if (service.slug === activeService.slug) return

    // Use Flip animation for smooth transitions
    doFlip(() => {
      setActiveService(service)
      onServiceChange?.(service)
    })
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          {/* Tab Navigation */}
          <div className="flex flex-col md:flex-row justify-center items-center mb-16">
            <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-0">
              {SERVICES.map((service) => (
                <button
                  key={service.slug}
                  onClick={() => handleTabChange(service)}
                  className={`service-tab-item px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    activeService.slug === service.slug
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  data-flip-id={`tab-${service.slug}`}
                >
                  {service.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Service Card */}
          <div className="service-tab-item" data-flip-id={`service-card-${activeService.slug}`}>
            <ServiceCard service={activeService} />
          </div>
        </div>
      </div>
    </section>
  )
}
