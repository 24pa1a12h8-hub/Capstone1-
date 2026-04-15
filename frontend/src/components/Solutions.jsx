/**
 * Solutions Section
 * Target audience cards with statistics showing impact.
 */

import React from "react";
import { GraduationCap, Briefcase, Building2 } from "lucide-react";

const solutions = [
  {
    icon: GraduationCap,
    title: "Universities & Colleges",
    description:
      "Protect your institution's reputation by enabling instant verification of issued certificates. Reduce fraud claims by 50%.",
    stat: "50%",
    statLabel: "Reduction in Fraud Claims",
    gradient: "from-teal-500 to-emerald-600",
  },
  {
    icon: Briefcase,
    title: "Employers & Recruiters",
    description:
      "Verify candidate credentials before hiring. Our trust-based scoring eliminates 90% of manual verification effort.",
    stat: "90%",
    statLabel: "Less Manual Verification",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Building2,
    title: "Verification Agencies",
    description:
      "Scale your verification services with our API. Process 10x more certificates without additional headcount.",
    stat: "10x",
    statLabel: "Faster Processing",
    gradient: "from-violet-500 to-purple-600",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase mb-2">
            Solutions
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Built for Every Stakeholder
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Whether you&apos;re an institution issuing certificates or an
            employer verifying them, TrustChain+ has you covered.
          </p>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Top gradient bar */}
              <div
                className={`h-1.5 bg-gradient-to-r ${solution.gradient}`}
              />

              <div className="p-7">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <solution.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {solution.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {solution.description}
                </p>

                {/* Stat */}
                <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4">
                  <span
                    className={`text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${solution.gradient}`}
                  >
                    {solution.stat}
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    {solution.statLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
