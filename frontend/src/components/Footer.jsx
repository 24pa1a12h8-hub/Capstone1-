/**
 * Footer Component
 * Site footer with logo, tagline, and navigation links.
 */

import React from "react";
import { Shield } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Verify Certificate", href: "#verify" },
    { label: "API Documentation", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
  ],
  Contact: [
    { label: "Support", href: "#contact" },
    { label: "Sales", href: "#contact" },
    { label: "Partners", href: "#" },
    { label: "Media Inquiries", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                TrustChain<span className="text-teal-400">+</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Building trust in academic credentials through instant digital
              verification and trust-based scoring.
            </p>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} TrustChain+. All rights
              reserved.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-teal-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            Designed for institutions that care about credibility.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs hover:text-teal-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs hover:text-teal-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs hover:text-teal-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
