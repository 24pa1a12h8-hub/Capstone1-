/**
 * App Component
 * Root component that assembles all sections of the TrustChain+ landing page.
 */

import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Solutions from "./components/Solutions";
import VerifySection from "./components/VerifySection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <VerifySection />
      <Features />
      <Solutions />
      <CTA />
      <Footer />
    </div>
  );
}
