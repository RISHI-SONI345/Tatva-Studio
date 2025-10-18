'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../../components/ui/accordion'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface FAQItem {
  id: string
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: 'timeline',
    question: 'How long does a typical project take?',
    answer: 'Most projects take 4-12 weeks depending on complexity. Mobile apps typically take 6-12 weeks, web applications 4-8 weeks, and AI prototypes 3-6 weeks. We provide detailed timelines during our initial consultation.',
  },
  {
    id: 'process',
    question: 'What does your development process look like?',
    answer: 'We follow a structured 6-step process: Discover (requirements gathering), Prototype (rapid validation), Design System (scalable design), Build (development), QA & Performance (testing), and Launch & Handoff (deployment and documentation).',
  },
  {
    id: 'pricing',
    question: 'How do you price your projects?',
    answer: 'We offer transparent, fixed-price quotes based on project scope and requirements. Pricing typically ranges from ₹2-15 lakhs depending on complexity. We provide detailed estimates after our free consultation.',
  },
  {
    id: 'support',
    question: 'What kind of support do you provide after launch?',
    answer: 'We include 3 months of free bug fixes and minor updates. For ongoing maintenance and feature additions, we offer flexible support packages. All projects come with comprehensive documentation and handover materials.',
  },
  {
    id: 'tech',
    question: 'What technologies do you work with?',
    answer: 'We specialize in modern, production-ready technologies: Flutter for mobile apps, Next.js/React for web applications, and Python/OpenAI for AI solutions. We choose the best tech stack for each project\'s specific needs.',
  },
]

export default function FAQ() {
  const containerRef = useReveal({
    selector: '.faq-item',
    stagger: 0.1,
    y: 20,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Smooth accordion animations
      const accordionItems = containerRef.current?.querySelectorAll('[data-state="open"]')
      accordionItems?.forEach((item) => {
        gsap.fromTo(
          item,
          {
            height: 0,
            opacity: 0,
          },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
          }
        )
      })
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
            Frequently asked questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Got questions? We've got answers. Here are the most common 
            questions we hear from business owners like you.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item) => (
              <AccordionItem 
                key={item.id} 
                value={item.id}
                className="faq-item bg-white rounded-lg border border-gray-200 px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Still have questions? We're here to help.
          </p>
          <a 
            href="/book" 
            className="text-blue-600 hover:text-blue-700 font-medium underline"
          >
            Book a free consultation →
          </a>
        </div>
      </div>
    </section>
  )
}
