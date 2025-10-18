'use client'

import { useCallback, useRef } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'

// Register Flip plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(Flip)
}

export function useFlip(scopeRef: React.RefObject<HTMLElement>) {
  const doFlip = useCallback((onChange: () => void) => {
    if (!scopeRef.current) return () => {}

    const ctx = gsap.context(() => {
      // Get current state of all elements with data-flip-id
      const state = Flip.getState("[data-flip-id]", { 
        props: "opacity,transform,scale,rotation" 
      })
      
      // Execute the change
      onChange()
      
      // Animate from previous state to new state
      Flip.from(state, { 
        duration: 0.6, 
        ease: "power2.out", 
        absolute: true, 
        stagger: 0.03,
        scale: true,
        simple: true
      })
    }, scopeRef)

    return () => {
      ctx.revert()
    }
  }, [scopeRef])

  return { doFlip }
}

// Alternative hook for simpler flip animations
export function useSimpleFlip() {
  const doSimpleFlip = useCallback((elements: string, onChange: () => void) => {
    const state = Flip.getState(elements)
    onChange()
    Flip.from(state, { 
      duration: 0.4, 
      ease: "power2.out",
      stagger: 0.02
    })
  }, [])

  return { doSimpleFlip }
}
