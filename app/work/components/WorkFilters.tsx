'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import { 
  Checkbox 
} from '../../../components/ui/checkbox'
import { 
  CASE_STUDIES, 
  getUniqueIndustries, 
  getUniqueTech, 
  getUniqueYears,
  type TechTag 
} from '../../../data/work'

interface FilterState {
  category: string
  industry: string
  year: number | null
  tech: TechTag[]
  sort: 'newest' | 'oldest' | 'alphabetical'
}

interface WorkFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  initialFilters?: Partial<FilterState>
}

export default function WorkFilters({ onFiltersChange, initialFilters }: WorkFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    industry: 'All',
    year: null,
    tech: [],
    sort: 'newest',
    ...initialFilters
  })

  const [isExpanded, setIsExpanded] = useState(false)

  // Debounced filter updates
  const debouncedUpdate = useCallback(
    debounce((newFilters: FilterState) => {
      onFiltersChange(newFilters)
    }, 150),
    [onFiltersChange]
  )

  useEffect(() => {
    debouncedUpdate(filters)
  }, [filters, debouncedUpdate])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const toggleTech = (tech: TechTag) => {
    setFilters(prev => ({
      ...prev,
      tech: prev.tech.includes(tech)
        ? prev.tech.filter(t => t !== tech)
        : [...prev.tech, tech]
    }))
  }

  const clearFilters = () => {
    setFilters({
      category: 'All',
      industry: 'All',
      year: null,
      tech: [],
      sort: 'newest'
    })
  }

  const hasActiveFilters = filters.category !== 'All' || 
                          filters.industry !== 'All' || 
                          filters.year !== null || 
                          filters.tech.length > 0

  const categories = ['All', 'Web App', 'Mobile App', 'Website', 'AI/Automation']
  const industries = ['All', ...getUniqueIndustries()]
  const years = [null, ...getUniqueYears()]
  const techOptions = getUniqueTech()

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
      {/* Main Filters Row */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Category:</label>
          <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Industry Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Industry:</label>
          <Select value={filters.industry} onValueChange={(value) => updateFilter('industry', value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {industries.map(industry => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Year Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Year:</label>
          <Select 
            value={filters.year?.toString() || 'All'} 
            onValueChange={(value) => updateFilter('year', value === 'All' ? null : parseInt(value))}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              {years.filter(year => year !== null).map(year => (
                <SelectItem key={year} value={year!.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Sort:</label>
          <Select value={filters.sort} onValueChange={(value: any) => updateFilter('sort', value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="alphabetical">A→Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Expand/Collapse Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-auto"
        >
          {isExpanded ? 'Less Filters' : 'More Filters'}
        </Button>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-gray-500 hover:text-gray-700"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="border-t pt-4">
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Technologies:
            </label>
            <div className="flex flex-wrap gap-2">
              {techOptions.map(tech => (
                <Badge
                  key={tech}
                  variant={filters.tech.includes(tech) ? "default" : "outline"}
                  className="cursor-pointer hover:bg-blue-50"
                  onClick={() => toggleTech(tech)}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="border-t pt-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-500">Active filters:</span>
            {filters.category !== 'All' && (
              <Badge variant="secondary" className="text-xs">
                {filters.category}
              </Badge>
            )}
            {filters.industry !== 'All' && (
              <Badge variant="secondary" className="text-xs">
                {filters.industry}
              </Badge>
            )}
            {filters.year && (
              <Badge variant="secondary" className="text-xs">
                {filters.year}
              </Badge>
            )}
            {filters.tech.map(tech => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Debounce utility function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}
