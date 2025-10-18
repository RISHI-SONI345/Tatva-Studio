'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { useReveal } from './motion/useReveal'
import { useReducedMotion } from './motion/useReducedMotion'
import Link from 'next/link'
import Image from 'next/image'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface WorkItem {
  id: string
  title: string
  description: string
  outcome: string
  tech: string[]
  coverImage: string
  videoLoop: string
  link: string
}

const workItems: WorkItem[] = [
  {
    id: 'ems-civil',
    title: 'Employee Management System',
    description: 'A comprehensive system for managing construction site workers, schedules, and project documentation.',
    outcome: 'Reduced site delays & paperwork for a civil engineering firm',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    coverImage: '/media/work/ems-cover.webp',
    videoLoop: '/media/work/ems-loop.webm',
    link: '/work/ems-civil',
  },
  {
    id: 'focus-tracker',
    title: 'Distraction Tracker App',
    description: 'A mobile app helping students track and minimize distractions during study sessions.',
    outcome: 'Improved study focus for an Indian institute\'s student cohort',
    tech: ['Flutter', 'Firebase', 'Riverpod'],
    coverImage: '/media/work/focus-cover.webp',
    videoLoop: '/media/work/focus-loop.webm',
    link: '/work/focus-tracker',
  },
]

export default function WorkShowcase() {
  const containerRef = useReveal({
    selector: '.work-card',
    stagger: 0.3,
    y: 40,
  })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // 3D tilt effect on hover
      const cards = containerRef.current?.querySelectorAll('.work-card')
      cards?.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            rotationY: 5,
            rotationX: 5,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out',
            transformOrigin: 'center center',
          })
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          })
        })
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
            Work that moves the needle
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real projects, real results. See how we've helped non-tech businesses 
            transform their operations with custom software.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {workItems.map((item) => (
            <WorkCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/work">View all projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function WorkCard({ item }: { item: WorkItem }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="work-card group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden">
        {/* Placeholder for cover image - replace with actual image */}
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <div className="text-white text-2xl font-bold">{item.title}</div>
        </div>
        
        {/* Video overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1"></div>
            </div>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="text-2xl font-display font-semibold text-gray-900 mb-3">
          {item.title}
        </h3>
        
        <p className="text-gray-600 mb-4">
          {item.description}
        </p>

        <div className="mb-4">
          <p className="text-sm font-medium text-green-600 mb-2">Outcome:</p>
          <p className="text-sm text-gray-700">{item.outcome}</p>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-blue-600 mb-2">Tech Stack:</p>
          <div className="flex flex-wrap gap-2">
            {item.tech.map((tech) => (
              <span 
                key={tech}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <Button asChild className="w-full">
          <Link href={item.link}>View Case Study</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
