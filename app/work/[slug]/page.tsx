import { notFound } from 'next/navigation'
import { CASE_STUDIES } from '../../../data/work'
import CaseStudyPageClient from './CaseStudyPageClient'

interface CaseStudyPageProps {
  params: {
    slug: string
  }
}

// Generate static params for all case studies
export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }))
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = CASE_STUDIES.find(study => study.slug === params.slug)

  if (!caseStudy) {
    notFound()
  }

  return <CaseStudyPageClient caseStudy={caseStudy} />
}