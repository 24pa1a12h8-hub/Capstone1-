/**
 * CTA (Call to Action) Section
 * Encourages users to get started or request a demo
 */
export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-teal-600 to-emerald-600 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
        {/* Decorative elements */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
              Ready to Restore Credibility?
            </h2>
            <p className="text-lg text-teal-100 max-w-2xl mx-auto mb-10">
              Join hundreds of institutions already using TrustChain+ to verify certificates and protect their reputation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#verify"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-teal-700 font-semibold rounded-xl hover:bg-teal-50 transition-all duration-200 shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Get Started Free
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Request Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
