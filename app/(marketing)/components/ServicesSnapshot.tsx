'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface Service {
  id: string
  title: string
  description: string
  icon: string
  deliverables: string[]
  timeline: string
  tech: string[]
}

const services: Service[] = [
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that work seamlessly across devices.',
    icon: '📱',
    deliverables: ['iOS & Android apps', 'Cross-platform solutions', 'App Store deployment', 'Push notifications'],
    timeline: '6-12 weeks',
    tech: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  {
    id: 'web',
    title: 'Web Applications',
    description: 'Modern, responsive web applications built for scale and performance.',
    icon: '🌐',
    deliverables: ['Responsive websites', 'Web applications', 'Admin dashboards', 'API integrations'],
    timeline: '4-8 weeks',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
  },
  {
    id: 'ai',
    title: 'AI Prototypes',
    description: 'Custom AI solutions and automation workflows to streamline your business processes.',
    icon: '🤖',
    deliverables: ['AI chatbots', 'Process automation', 'Data analysis tools', 'Workflow optimization'],
    timeline: '3-6 weeks',
    tech: ['OpenAI API', 'Python', 'LangChain', 'Vector DBs'],
  },
]

export default function ServicesSnapshot() {
  const containerRef = useReveal({
    selector: '.service-card',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Flip effect on hover
      const cards = containerRef.current?.querySelectorAll('.service-card')
      cards?.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card.querySelector('.service-front'), {
            rotationY: 180,
            duration: 0.6,
            ease: 'power2.inOut',
          })
          gsap.to(card.querySelector('.service-back'), {
            rotationY: 0,
            duration: 0.6,
            ease: 'power2.inOut',
          })
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card.querySelector('.service-front'), {
            rotationY: 0,
            duration: 0.6,
            ease: 'power2.inOut',
          })
          gsap.to(card.querySelector('.service-back'), {
            rotationY: -180,
            duration: 0.6,
            ease: 'power2.inOut',
          })
        })
      })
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
            Three ways to win
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you need a mobile app, web platform, or AI automation, 
            we've got the expertise to bring your vision to life.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="service-card group h-80 cursor-pointer overflow-hidden">
      <div className="relative w-full h-full">
        {/* Front side */}
        <div className="service-front absolute inset-0 w-full h-full backface-hidden">
          <CardHeader className="text-center pb-4">
            <div className="text-4xl mb-4">{service.icon}</div>
            <CardTitle className="text-2xl font-display">{service.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-6">{service.description}</p>
            <div className="text-sm text-blue-600 font-medium">
              Hover to see details →
            </div>
          </CardContent>
        </div>

        {/* Back side */}
        <div className="service-back absolute inset-0 w-full h-full backface-hidden transform rotate-y-180">
          <CardContent className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-display font-semibold mb-4">
                What you get:
              </h3>
              <ul className="space-y-2 mb-6">
                {service.deliverables.map((item, index) => (
                  <li key={index} className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Timeline:</span>
                <span className="font-medium text-blue-600">{service.timeline}</span>
              </div>
              <div className="mt-2">
                <div className="text-xs text-gray-500 mb-1">Tech Stack:</div>
                <div className="flex flex-wrap gap-1">
                  {service.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
