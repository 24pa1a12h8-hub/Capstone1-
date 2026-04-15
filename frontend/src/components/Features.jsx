/**
 * Features Section
 * Grid layout of feature cards showcasing platform capabilities.
 */

import React from "react";
import {
  Zap,
  BarChart3,
  Brain,
  Lock,
  Globe,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Verification",
    description:
      "Verify certificates in under 3 seconds. No waiting, no manual checks — just instant, reliable results.",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
  },
  {
    icon: BarChart3,
    title: "Trust-Based Scoring",
    description:
      "Get a quantified trust score (0–100) based on multiple verification parameters and risk indicators.",
    color: "from-teal-400 to-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: Brain,
    title: "Logical Analysis",
    description:
      "Advanced algorithms analyze date consistency, data completeness, institutional validity, and more.",
    color: "from-violet-400 to-purple-600",
    bg: "bg-violet-50",
  },
  {
    icon: Lock,
    title: "Tamper-Proof Records",
    description:
      "All verification records are securely stored with tamper-proof checksums for audit trails.",
    color: "from-rose-400 to-pink-600",
    bg: "bg-rose-50",
  },
  {
    icon: Globe,
    title: "Universal Access",
    description:
      "Works with certificates from any institution worldwide. No integrations needed — just enter the ID.",
    color: "from-sky-400 to-blue-600",
    bg: "bg-sky-50",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Updates",
    description:
      "Database continuously updated with new institutions and revocation lists for up-to-date results.",
    color: "from-emerald-400 to-green-600",
    bg: "bg-emerald-50",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase mb-2">
            Features
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Everything You Need to Fight Fraud
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            A comprehensive suite of verification tools designed for
            institutions, employers, and verification agencies.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal-100 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div
                className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <feature.icon
                  className={`w-6 h-6 bg-gradient-to-br ${feature.color} bg-clip-text`}
                  style={{ color: feature.color.includes("teal") ? "#0d9488" : undefined }}
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
