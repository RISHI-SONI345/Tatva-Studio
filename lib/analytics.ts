// Analytics helper functions
// TODO: Integrate with your preferred analytics service (Google Analytics, Plausible, etc.)

interface AnalyticsEvent {
  action: string
  category: string
  label?: string
  value?: number
}

interface PageViewEvent {
  page: string
  title: string
  url: string
}

// Track custom events
export function trackEvent(event: AnalyticsEvent): void {
  // Example implementation for Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
    })
  }

  // Example implementation for Plausible
  if (typeof window !== 'undefined' && (window as any).plausible) {
    (window as any).plausible(event.action, {
      props: {
        category: event.category,
        label: event.label,
        value: event.value,
      },
    })
  }

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics Event:', event)
  }
}

// Track page views
export function trackPageView(event: PageViewEvent): void {
  // Example implementation for Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: event.title,
      page_location: event.url,
    })
  }

  // Example implementation for Plausible
  if (typeof window !== 'undefined' && (window as any).plausible) {
    (window as any).plausible('pageview', {
      props: {
        page: event.page,
        title: event.title,
      },
    })
  }

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Page View:', event)
  }
}

// Common event tracking functions
export const analytics = {
  // Track CTA clicks
  trackCTAClick: (ctaText: string, location: string) => {
    trackEvent({
      action: 'cta_click',
      category: 'engagement',
      label: `${ctaText} - ${location}`,
    })
  },

  // Track form submissions
  trackFormSubmission: (formName: string) => {
    trackEvent({
      action: 'form_submit',
      category: 'conversion',
      label: formName,
    })
  },

  // Track work showcase interactions
  trackWorkView: (projectId: string) => {
    trackEvent({
      action: 'work_view',
      category: 'engagement',
      label: projectId,
    })
  },

  // Track FAQ interactions
  trackFAQOpen: (questionId: string) => {
    trackEvent({
      action: 'faq_open',
      category: 'engagement',
      label: questionId,
    })
  },

  // Track scroll depth
  trackScrollDepth: (depth: number) => {
    trackEvent({
      action: 'scroll_depth',
      category: 'engagement',
      label: `${depth}%`,
      value: depth,
    })
  },
}

// Initialize analytics (call this in your layout or _app)
export function initializeAnalytics(): void {
  // Add your analytics initialization code here
  // Example for Google Analytics:
  // gtag('config', 'GA_MEASUREMENT_ID', {
  //   page_title: document.title,
  //   page_location: window.location.href,
  // })

  // Example for Plausible:
  // plausible('pageview')

  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics initialized')
  }
}
