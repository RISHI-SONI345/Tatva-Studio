import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

// Initialize GSAP plugins safely
let isInitialized = false;

const initializeGSAP = () => {
  if (typeof window === 'undefined' || isInitialized) return;
  
  try {
    gsap.registerPlugin(ScrollTrigger, Flip)
    
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: "play none none reverse",
      scroller: "body"
    })
    
    // Configure GSAP defaults
    gsap.defaults({
      ease: "power2.out",
      duration: 0.5
    })
    
    isInitialized = true;
  } catch (error) {
    console.error('GSAP initialization failed:', error);
  }
}

// Initialize immediately if window is available
if (typeof window !== 'undefined') {
  initializeGSAP();
}

export { gsap, ScrollTrigger, Flip, initializeGSAP }

// Utility functions for common animations
export const fadeInUp = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(element, 
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay, ease: "power2.out" }
  )
}

export const fadeIn = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(element, 
    { opacity: 0 },
    { opacity: 1, duration: 0.6, delay, ease: "power2.out" }
  )
}

export const scaleIn = (element: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(element, 
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6, delay, ease: "back.out(1.7)" }
  )
}

export const staggerChildren = (parent: gsap.TweenTarget, children: string, delay = 0.1) => {
  return gsap.fromTo(children, 
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: delay, ease: "power2.out" },
    { scope: parent }
  )
}
