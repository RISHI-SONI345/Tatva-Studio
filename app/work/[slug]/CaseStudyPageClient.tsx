'use client'

import { useLenis } from '@/components/motion/useLenis'
import { type CaseStudy } from '../../../data/work'

// Import case study components
import CS_Hero from './components/CS_Hero'
import CS_Overview from './components/CS_Overview'
import CS_MediaStrip from './components/CS_MediaStrip'
import CS_Steps from './components/CS_Steps'
import CS_Quote from './components/CS_Quote'
import CS_NextProject from './components/CS_NextProject'

interface CaseStudyPageClientProps {
  caseStudy: CaseStudy
}

export default function CaseStudyPageClient({ caseStudy }: CaseStudyPageClientProps) {
  const lenisRef = useLenis()

  return (
    <>
      <main ref={lenisRef} className="relative">
        {/* Hero Section */}
        <CS_Hero caseStudy={caseStudy} />
        
        {/* Overview Section */}
        <CS_Overview caseStudy={caseStudy} />
        
        {/* Media Strip */}
        <CS_MediaStrip caseStudy={caseStudy} />
        
        {/* Process Steps */}
        <CS_Steps caseStudy={caseStudy} />
        
        {/* Client Quote */}
        <CS_Quote caseStudy={caseStudy} />
        
        {/* Next Project */}
        <CS_NextProject currentCaseStudy={caseStudy} />
      </main>

      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": caseStudy.title,
            "description": caseStudy.summary,
            "image": caseStudy.cover.image,
            "author": {
              "@type": "Organization",
              "name": "Tattva"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Tattva",
              "logo": {
                "@type": "ImageObject",
                "url": "https://tattva.studio/logo.png"
              }
            },
            "datePublished": `${caseStudy.year}-01-01`,
            "dateModified": `${caseStudy.year}-01-01`,
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://tattva.studio/work/${caseStudy.slug}`
            },
            "about": {
              "@type": "Thing",
              "name": caseStudy.industry
            },
            "keywords": [
              caseStudy.category,
              caseStudy.industry,
              ...caseStudy.tech
            ].join(", ")
          })
        }}
      />
    </>
  )
}
