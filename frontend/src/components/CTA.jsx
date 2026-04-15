/**
 * CTA (Call to Action) Section
 * Encourages users to get started with the platform.
 */

import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            Ready to Restore Credibility?
          </h2>
          <p className="mt-4 text-lg text-teal-100 leading-relaxed">
            Join 500+ institutions already using TrustChain+ to eliminate
            certificate fraud and build trust in academic credentials.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <a
              href="#verify"
              className="inline-flex items-center gap-2 bg-white text-teal-700 font-semibold px-8 py-3.5 rounded-xl transition-all hover:bg-teal-50 shadow-lg hover:-translate-y-0.5"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-teal-500/30 hover:bg-teal-500/40 text-white font-semibold px-8 py-3.5 rounded-xl transition-all border border-teal-400/30 hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4" />
              Request Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
