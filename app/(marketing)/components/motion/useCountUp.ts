'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseCountUpOptions {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  separator?: string
  trigger?: string | Element
  start?: string
  endTrigger?: string
}

export function useCountUp(options: UseCountUpOptions) {
  const {
    end,
    duration = 2,
    suffix = '',
    prefix = '',
    separator = '',
    trigger,
    start = 'top 80%',
    endTrigger = 'bottom 20%',
  } = options

  const elementRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!elementRef.current || prefersReducedMotion) {
      // If reduced motion, just set the final value
      if (elementRef.current) {
        elementRef.current.textContent = `${prefix}${end.toLocaleString()}${suffix}`
      }
      return
    }

    const ctx = gsap.context(() => {
      const obj = { value: 0 }
      
      gsap.to(obj, {
        value: end,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          if (elementRef.current) {
            const formattedValue = separator 
              ? obj.value.toLocaleString()
              : Math.round(obj.value).toString()
            elementRef.current.textContent = `${prefix}${formattedValue}${suffix}`
          }
        },
        scrollTrigger: {
          trigger: trigger || elementRef.current,
          start,
          end: endTrigger,
          toggleActions: 'play none none reverse',
        },
      })
    }, elementRef)

    return () => {
      ctx.revert()
    }
  }, [end, duration, suffix, prefix, separator, trigger, start, endTrigger, prefersReducedMotion])

  return elementRef
}
