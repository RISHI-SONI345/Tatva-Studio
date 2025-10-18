'use client'

import { useState } from 'react'
import { useLenis } from '@/components/motion/useLenis'
import { SERVICES, type Service } from '../../data/services'

// Import all components
import ServicesHero from './components/ServicesHero'
import ServiceTabs from './components/ServiceTabs'
import DeliverablesList from './components/DeliverablesList'
import PackageCompare from './components/PackageCompare'
import EngagementModels from './components/EngagementModels'
import ServicesFAQ from './components/ServicesFAQ'
import ServicesCTA from './components/ServicesCTA'

export default function ServicesPageClient() {
  const [activeService, setActiveService] = useState<Service>(SERVICES[0])
  const lenisRef = useLenis()

  const handleServiceChange = (service: Service) => {
    setActiveService(service)
  }

  return (
    <>
      <main ref={lenisRef} className="relative">
        {/* Hero Section */}
        <ServicesHero />
        
        {/* Service Tabs */}
        <ServiceTabs onServiceChange={handleServiceChange} />
        
        {/* Deliverables List */}
        <DeliverablesList service={activeService} />
        
        {/* Package Comparison */}
        <PackageCompare service={activeService} />
        
        {/* Engagement Models */}
        <EngagementModels />
        
        {/* FAQ */}
        <ServicesFAQ />
        
        {/* CTA Section */}
        <ServicesCTA />
      </main>

      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Tattva Services",
            "description": "Mobile (Flutter), Web (Next.js), and AI prototypes for non-tech teams in India",
            "numberOfItems": SERVICES.length,
            "itemListElement": SERVICES.map((service, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Service",
                "name": service.name,
                "description": service.who_for,
                "provider": {
                  "@type": "Organization",
                  "name": "Tattva"
                },
                "areaServed": {
                  "@type": "Country",
                  "name": "India"
                },
                "serviceType": service.slug,
                "offers": {
                  "@type": "Offer",
                  "priceRange": `₹${service.price_inr_lakh.MVP[0]}L - ₹${service.price_inr_lakh.MVP[1]}L`,
                  "availability": "https://schema.org/InStock"
                }
              }
            }))
          })
        }}
      />
    </>
  )
}
