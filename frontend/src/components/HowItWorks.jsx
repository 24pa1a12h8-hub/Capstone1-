/**
 * How It Works Section
 * Displays 3 steps in a horizontal timeline layout for desktop.
 */

import React from "react";
import { QrCode, Search, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    step: "01",
    title: "Scan QR Code",
    description:
      "Upload or scan the QR code printed on the certificate. Our system instantly reads and extracts the embedded data.",
  },
  {
    icon: Search,
    step: "02",
    title: "Analyze & Score",
    description:
      "Our AI-powered engine cross-references the data against verified databases, checks for anomalies, and assigns a trust score.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Get Trust Score",
    description:
      "Receive an instant trust score (0–100) with a detailed breakdown of findings, anomalies detected, and verification status.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase mb-2">
            How It Works
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Three Simple Steps to Verify
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Our streamlined process makes certificate verification fast,
            reliable, and accessible to everyone.
          </p>
        </div>

        {/* Steps - Horizontal Timeline */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-0">
          {steps.map((item, index) => (
            <div key={item.step} className="flex-1 flex flex-col items-center text-center relative">
              {/* Connector line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-teal-300 to-teal-100 z-0" />
              )}

              {/* Icon */}
              <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-200 mb-5">
                <item.icon className="w-9 h-9 text-white" />
              </div>

              {/* Step number */}
              <span className="text-xs font-bold text-teal-500 tracking-widest uppercase mb-2">
                Step {item.step}
              </span>

              {/* Title & Description */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
