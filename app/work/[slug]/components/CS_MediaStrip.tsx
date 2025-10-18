'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type CaseStudy } from '../../../../data/work'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface CS_MediaStripProps {
  caseStudy: CaseStudy
}

export default function CS_MediaStrip({ caseStudy }: CS_MediaStripProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useReveal({
    selector: '.cs-media-item',
    stagger: 0.1,
    y: 20,
  })
  const prefersReducedMotion = useReducedMotion()

  if (!caseStudy.media || caseStudy.media.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Project Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the project in action with screenshots and demonstrations.
            </p>
          </div>

          {/* Main Media Display */}
          <div className="mb-8">
            <div className="relative aspect-video bg-white rounded-lg overflow-hidden shadow-lg">
              {caseStudy.media[activeIndex] && (
                <div className="w-full h-full flex items-center justify-center">
                  {caseStudy.media[activeIndex].type === 'video' ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="text-4xl mb-4">🎥</div>
                        <p className="text-lg">Video: {caseStudy.media[activeIndex].alt}</p>
                        <p className="text-sm opacity-75 mt-2">
                          {caseStudy.media[activeIndex].src}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="text-gray-600 text-center">
                        <div className="text-4xl mb-4">🖼️</div>
                        <p className="text-lg">Image: {caseStudy.media[activeIndex].alt}</p>
                        <p className="text-sm opacity-75 mt-2">
                          {caseStudy.media[activeIndex].src}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="flex flex-wrap justify-center gap-4">
            {caseStudy.media.map((media, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`cs-media-item relative w-24 h-16 rounded-lg overflow-hidden transition-all duration-300 ${
                  activeIndex === index 
                    ? 'ring-2 ring-blue-500 scale-105' 
                    : 'hover:scale-105 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-xs">
                    {media.type === 'video' ? '🎥' : '🖼️'}
                  </span>
                </div>
                {activeIndex === index && (
                  <div className="absolute inset-0 bg-blue-500/20"></div>
                )}
              </button>
            ))}
          </div>

          {/* Media Description */}
          {caseStudy.media[activeIndex] && (
            <div className="text-center mt-6">
              <p className="text-gray-600 text-sm">
                {caseStudy.media[activeIndex].alt}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
