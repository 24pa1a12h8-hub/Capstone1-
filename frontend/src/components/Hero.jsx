/**
 * Hero Section Component
 * Main landing area with headline, CTA buttons, and trust score preview.
 */

import React from "react";
import { ArrowRight, QrCode, BadgeCheck } from "lucide-react";
import TrustScoreRing from "./TrustScoreRing";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-br from-teal-50/60 via-white to-emerald-50/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-full px-4 py-1.5 mb-6">
              <BadgeCheck className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-semibold text-teal-700 tracking-wide">
                Trusted by 500+ Institutions
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              We Don&apos;t Just Verify
              <br />
              Certificates{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                We Verify Trust
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Instant digital verification using trust-based scoring. Protect
              institutions, employers, and students from certificate fraud.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#verify"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-teal-200 hover:shadow-teal-300 hover:-translate-y-0.5"
              >
                Start Verifying
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#verify"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-7 py-3.5 rounded-xl border border-gray-200 transition-all hover:border-teal-300 hover:-translate-y-0.5"
              >
                <QrCode className="w-4 h-4 text-teal-600" />
                Scan QR Code
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start">
              <div>
                <p className="text-2xl font-bold text-gray-900">10K+</p>
                <p className="text-xs text-gray-500">Verified Certificates</p>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <p className="text-2xl font-bold text-gray-900">99.2%</p>
                <p className="text-xs text-gray-500">Accuracy Rate</p>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <p className="text-2xl font-bold text-gray-900">&lt;3s</p>
                <p className="text-xs text-gray-500">Avg. Verification</p>
              </div>
            </div>
          </div>

          {/* Right Content - Trust Score Ring */}
          <div className="flex-shrink-0 animate-fade-in-up">
            <div className="relative">
              {/* Decorative background rings */}
              <div className="absolute -inset-8 bg-gradient-to-br from-teal-100/50 to-emerald-100/30 rounded-full blur-2xl" />
              <div className="relative bg-white rounded-3xl shadow-xl shadow-teal-100 border border-teal-100/50 p-10">
                <TrustScoreRing score={94} size={200} strokeWidth={14} />
                <div className="mt-4 text-center">
                  <p className="text-sm font-semibold text-teal-700">
                    Highly Trusted
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    CERT-2024-001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
