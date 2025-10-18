import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book a Free Consultation — Tattva',
  description: 'Book a free 20-minute consultation to discuss your project. No commitment required.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function BookPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Book a Free Consultation
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Let's discuss your project and see how we can help you build something amazing. 
              No commitment required.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Calendly Embed Placeholder */}
              <div className="space-y-6">
                <h2 className="text-2xl font-display font-semibold text-gray-900">
                  Schedule Your Call
                </h2>
                <p className="text-gray-600">
                  Choose a time that works for you. We'll discuss your project, 
                  answer any questions, and provide initial recommendations.
                </p>
                
                {/* Placeholder for Calendly embed */}
                <div className="bg-gray-100 rounded-lg p-8 text-center">
                  <div className="text-gray-500 mb-4">
                    <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium">Calendly Integration</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Calendar widget will be embedded here
                  </p>
                </div>
              </div>

              {/* What to Expect */}
              <div className="space-y-6">
                <h2 className="text-2xl font-display font-semibold text-gray-900">
                  What to Expect
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Project Discussion</h3>
                      <p className="text-gray-600 text-sm">We'll understand your business goals and technical requirements</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Technical Assessment</h3>
                      <p className="text-gray-600 text-sm">Review your current setup and identify the best approach</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Timeline & Budget</h3>
                      <p className="text-gray-600 text-sm">Get realistic estimates for your project timeline and investment</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Next Steps</h3>
                      <p className="text-gray-600 text-sm">Clear roadmap for moving forward, if we're a good fit</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="font-semibold text-blue-900 mb-2">Free & No Commitment</h3>
                  <p className="text-blue-800 text-sm">
                    This consultation is completely free. We'll only work together if it makes sense for both parties.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Prefer to email us directly?
            </p>
            <a 
              href="mailto:hello@tattva.studio" 
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              hello@tattva.studio
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
