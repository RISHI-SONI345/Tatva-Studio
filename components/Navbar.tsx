'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, initializeGSAP } from '../lib/gsap'
import { Button } from './ui/button'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const navbarRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!navbarRef.current) return

    // Initialize GSAP if needed
    initializeGSAP();
    
    // Check if GSAP is available
    if (typeof window === 'undefined' || !gsap) {
      console.warn('GSAP not available in Navbar, showing static content');
      return;
    }

    try {
      const ctx = gsap.context(() => {
      // Initial navbar animation
      gsap.fromTo(
        navbarRef.current,
        {
          y: -100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
        }
      )
    }, navbarRef)

    return () => {
      try {
        ctx.revert()
      } catch (error) {
        console.error('Navbar cleanup failed:', error);
      }
    }
    } catch (error) {
      console.error('Navbar GSAP setup failed:', error);
    }
  }, [])

  const navItems = [
    { href: '/work', label: 'Work' },
    { href: '/services', label: 'Services' },
    { href: '/demo', label: 'Demo' },
    { href: '/book', label: 'Book Call' },
  ]

  const isActive = (href: string) => {
    if (href === '/work' && pathname.startsWith('/work')) return true
    if (href === '/services' && pathname.startsWith('/services')) return true
    if (href === '/demo' && pathname.startsWith('/demo')) return true
    if (href === '/book' && pathname === '/book') return true
    return pathname === href
  }

  return (
    <nav
      ref={navbarRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between p-8">
        <Link href="/" className="text-2xl md:text-3xl font-display font-bold text-gray-900 hover:text-blue-600 transition-colors duration-200">
          Tattva
        </Link>
        <div className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-5 py-2 border border-black/20 rounded-full text-black/70 hover:text-white transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">{item.label}</span>
              <div className="absolute inset-0 bg-black rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
            </Link>
          ))}
        </div>

        <Button asChild size="sm" className="md:hidden">
          <Link href="/book">Menu</Link>
        </Button>
      </div>
    </nav>
  )
}
