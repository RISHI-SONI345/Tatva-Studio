'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useFlip } from '@/components/motion/useFlip'
import { useLenis } from '@/components/motion/useLenis'
import { 
  CASE_STUDIES, 
  filterCaseStudies, 
  sortCaseStudies,
  type CaseStudy,
  type TechTag 
} from '../../data/work'
import WorkFilters from './components/WorkFilters'
import WorkGrid from './components/WorkGrid'
import EmptyState from './components/EmptyState'
import { Button } from '../../components/ui/button'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface FilterState {
  category: string
  industry: string
  year: number | null
  tech: TechTag[]
  sort: 'newest' | 'oldest' | 'alphabetical'
}

export default function WorkPageClient() {
  const [filteredStudies, setFilteredStudies] = useState<CaseStudy[]>(CASE_STUDIES)
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    industry: 'All',
    year: null,
    tech: [],
    sort: 'newest'
  })

  const lenisRef = useLenis()
  const gridRef = useRef<HTMLDivElement>(null)
  const { doFlip } = useFlip(gridRef)

  const ITEMS_PER_PAGE = 12

  // Apply filters and sorting
  useEffect(() => {
    setIsLoading(true)
    
    const applyFilters = () => {
      let filtered = filterCaseStudies(CASE_STUDIES, {
        category: filters.category === 'All' ? undefined : filters.category,
        industry: filters.industry === 'All' ? undefined : filters.industry,
        year: filters.year || undefined,
        tech: filters.tech.length > 0 ? filters.tech as any : undefined
      })

      filtered = sortCaseStudies(filtered, filters.sort)
      setFilteredStudies(filtered)
      setCurrentPage(1)
    }

    // Use Flip animation for smooth transitions
    doFlip(() => {
      applyFilters()
      setTimeout(() => setIsLoading(false), 100)
    })
  }, [filters, doFlip])

  // Pagination
  const totalPages = Math.ceil(filteredStudies.length / ITEMS_PER_PAGE)
  const paginatedStudies = filteredStudies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1)
    }
  }

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters)
  }

  return (
    <main ref={lenisRef} className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Selected Work
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Real business outcomes for non-tech teams. Mobile apps, web products, and AI workflows built fast, shipped clean.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <WorkFilters 
            onFiltersChange={handleFiltersChange}
            initialFilters={filters}
          />

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              Showing {paginatedStudies.length} of {filteredStudies.length} projects
            </p>
          </div>

          {/* Work Grid */}
          <div ref={gridRef}>
            {filteredStudies.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                <WorkGrid 
                  caseStudies={paginatedStudies} 
                  isLoading={isLoading}
                />
                
                {/* Load More Button */}
                {currentPage < totalPages && (
                  <div className="text-center mt-12">
                    <Button 
                      onClick={handleLoadMore}
                      variant="outline"
                      size="lg"
                    >
                      Load More Projects
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Tattva Work Portfolio",
            "description": "Apps, web, and AI projects delivering measurable outcomes",
            "numberOfItems": CASE_STUDIES.length,
            "itemListElement": CASE_STUDIES.map((study, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "CreativeWork",
                "name": study.title,
                "description": study.summary,
                "url": `https://tattva.studio/work/${study.slug}`,
                "creator": {
                  "@type": "Organization",
                  "name": "Tattva"
                },
                "dateCreated": `${study.year}-01-01`,
                "about": {
                  "@type": "Thing",
                  "name": study.industry
                }
              }
            }))
          })
        }}
      />
    </main>
  )
}
