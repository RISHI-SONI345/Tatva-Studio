'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseRevealOptions {
  selector?: string
  stagger?: number
  delay?: number
  duration?: number
  y?: number
  trigger?: string | Element
  start?: string
  end?: string
}

export function useReveal(options: UseRevealOptions = {}) {
  const {
    selector = '.reveal',
    stagger = 0.1,
    delay = 0,
    duration = 0.6,
    y = 24,
    trigger,
    start = 'top 80%',
    end = 'bottom 20%',
  } = options

  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const elements = containerRef.current?.querySelectorAll(selector)
      if (!elements || elements.length === 0) return

      gsap.fromTo(
        elements,
        {
          y,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: trigger || containerRef.current,
            start,
            end,
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [selector, stagger, delay, duration, y, trigger, start, end, prefersReducedMotion])

  return containerRef
}
