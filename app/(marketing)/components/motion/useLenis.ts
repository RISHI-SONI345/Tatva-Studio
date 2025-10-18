'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Initialize Lenis
    lenisRef.current = new Lenis({
      wrapper: containerRef.current,
      content: containerRef.current,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    // Sync Lenis with GSAP ticker
    const ticker = (time: number) => {
      lenisRef.current?.raf(time)
    }
    gsap.ticker.add(ticker)

    // Cleanup
    return () => {
      gsap.ticker.remove(ticker)
      lenisRef.current?.destroy()
      lenisRef.current = null
    }
  }, [])

  return containerRef
}
