'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Badge } from '../../../components/ui/badge'
import { useReveal } from '@/components/motion/useReveal'
import { useReducedMotion } from '@/components/motion/useReducedMotion'
import { type Service, type PackageTier } from '../../../data/services'
import { formatTimeline, formatPrice } from '../../../lib/money'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface PackageCompareProps {
  service: Service
}

export default function PackageCompare({ service }: PackageCompareProps) {
  const containerRef = useReveal({
    selector: '.package-item',
    stagger: 0.2,
    y: 30,
  })
  const prefersReducedMotion = useReducedMotion()

  const tiers: PackageTier[] = ['Sprint', 'MVP', 'Scale']

  const getTierDescription = (tier: PackageTier): string => {
    switch (tier) {
      case 'Sprint':
        return 'Quick prototype or proof of concept'
      case 'MVP':
        return 'Minimum viable product for market validation'
      case 'Scale':
        return 'Full-featured solution ready for growth'
      default:
        return ''
    }
  }

  const getTierColor = (tier: PackageTier): string => {
    switch (tier) {
      case 'Sprint':
        return 'border-blue-200 bg-blue-50'
      case 'MVP':
        return 'border-green-200 bg-green-50'
      case 'Scale':
        return 'border-purple-200 bg-purple-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getTierBadgeColor = (tier: PackageTier): string => {
    switch (tier) {
      case 'Sprint':
        return 'bg-blue-100 text-blue-800'
      case 'MVP':
        return 'bg-green-100 text-green-800'
      case 'Scale':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Choose your package
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible packages designed to match your timeline and budget.
            </p>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Package</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Timeline</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Investment</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {tiers.map((tier) => (
                    <tr 
                      key={tier}
                      className="package-item border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <Badge className={getTierBadgeColor(tier)}>
                            {tier}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-gray-900">
                          {formatTimeline(service.timeline_weeks[tier])}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-gray-900">
                          {formatPrice(service.price_inr_lakh[tier])}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-gray-600 text-sm">
                          {getTierDescription(tier)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-6">
            {tiers.map((tier) => (
              <Card 
                key={tier}
                className={`package-item ${getTierColor(tier)}`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-display">
                      {tier} Package
                    </CardTitle>
                    <Badge className={getTierBadgeColor(tier)}>
                      {tier}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {getTierDescription(tier)}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Timeline</div>
                      <div className="font-semibold text-gray-900">
                        {formatTimeline(service.timeline_weeks[tier])}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Investment</div>
                      <div className="font-semibold text-gray-900">
                        {formatPrice(service.price_inr_lakh[tier])}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              All packages include complete handover documentation, team training, and 3 months of post-launch support. 
              Custom packages available for specific requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
