'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ParticleBackground from '@/components/ParticleBackground'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StrategySection from '@/components/StrategySection'
import ProductSection from '@/components/ProductSection'
import UseCasesSection from '@/components/UseCasesSection'
import ArchitectureSection from '@/components/ArchitectureSection'
import CTASection from '@/components/CTASection'
import PresentationMode from '@/components/PresentationMode'
import SlideHero from '@/components/slides/SlideHero'
import SlideStrategy from '@/components/slides/SlideStrategy'
import SlidePlatform from '@/components/slides/SlidePlatform'
import SlideUseCases from '@/components/slides/SlideUseCases'
import SlideArchitecture from '@/components/slides/SlideArchitecture'
import SlideCTA from '@/components/slides/SlideCTA'

const presentationSlides = [
  { id: 'hero', label: 'Overview', content: <SlideHero /> },
  { id: 'strategy', label: 'Strategy', content: <SlideStrategy /> },
  { id: 'platform', label: 'Platform', content: <SlidePlatform /> },
  { id: 'usecases', label: 'Use Cases', content: <SlideUseCases /> },
  { id: 'architecture', label: 'Architecture', content: <SlideArchitecture /> },
  { id: 'cta', label: 'Next Steps', content: <SlideCTA /> },
]

export default function Home() {
  const [presentationActive, setPresentationActive] = useState(false)

  return (
    <>
      <main className="relative">
        <ParticleBackground />
        <Navbar />
        <HeroSection />
        <div className="glow-line max-w-4xl mx-auto" />
        <StrategySection />
        <div className="glow-line max-w-4xl mx-auto" />
        <ProductSection />
        <div className="glow-line max-w-4xl mx-auto" />
        <UseCasesSection />
        <div className="glow-line max-w-4xl mx-auto" />
        <ArchitectureSection />
        <div className="glow-line max-w-4xl mx-auto" />
        <CTASection />
      </main>

      {/* Presentation mode toggle */}
      <button
        onClick={() => setPresentationActive(true)}
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-2 px-5 py-3 rounded-full bg-surface-light/80 backdrop-blur-xl border border-white/10 hover:border-bp-green/30 shadow-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,154,68,0.15)]"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-bp-green">
          <rect x="1" y="2" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M5 14H11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M8 12V14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M6.5 6L10.5 8L6.5 10V6Z" fill="currentColor"/>
        </svg>
        <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors">
          Present
        </span>
      </button>

      <AnimatePresence>
        {presentationActive && (
          <PresentationMode
            slides={presentationSlides}
            isActive={presentationActive}
            onExit={() => setPresentationActive(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
