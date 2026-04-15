/**
 * TrustChain+ App
 * Main application component that composes all page sections
 */
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Solutions from './components/Solutions'
import VerifySection from './components/VerifySection'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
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
  )
}

export default App
