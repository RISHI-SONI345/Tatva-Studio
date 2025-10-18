'use client'

import { Button } from '../../../components/ui/button'
import Link from 'next/link'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
}

export default function EmptyState({ 
  title = "No projects found",
  description = "Try adjusting your filters to see more projects.",
  actionLabel = "View all projects",
  actionHref = "/work"
}: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="text-gray-400 text-6xl mb-4">🔍</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Button asChild>
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      )}
    </div>
  )
}
