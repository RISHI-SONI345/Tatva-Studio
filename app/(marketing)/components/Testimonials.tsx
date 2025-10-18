'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent } from '../../../components/ui/card'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface Testimonial {
  id: string
  quote: string
  author: {
    name: string
    role: string
    company: string
    avatar?: string
  }
}

const testimonials: Testimonial[] = [
  {
    id: 'sharma',
    quote: "They delivered a clean system that our non-tech team actually uses. Turnaround was fast and results were measurable.",
    author: {
      name: "A. Sharma",
      role: "Partner",
      company: "CivilWorks India",
    },
  },
]

export default function Testimonials() {
  const containerRef = useReveal({
    selector: '.testimonial-card',
    stagger: 0.3,
    y: 40,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Fade in animation for testimonial text
      gsap.fromTo(
        '.testimonial-quote',
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            What our clients say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what real business owners 
            have to say about working with us.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="max-w-4xl mx-auto"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="testimonial-card group hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-8 md:p-12">
        <div className="text-center">
          {/* Quote */}
          <blockquote className="testimonial-quote text-2xl md:text-3xl font-display text-gray-900 mb-8 leading-relaxed">
            "{testimonial.quote}"
          </blockquote>

          {/* Author */}
          <div className="flex items-center justify-center space-x-4">
            {/* Avatar placeholder */}
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                {testimonial.author.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            
            <div className="text-left">
              <div className="font-semibold text-gray-900">
                {testimonial.author.name}
              </div>
              <div className="text-gray-600">
                {testimonial.author.role}, {testimonial.author.company}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
