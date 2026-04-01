'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Strategy', href: '#strategy' },
  { label: 'Platform', href: '#platform' },
  { label: 'Use Cases', href: '#usecases' },
  { label: 'Architecture', href: '#architecture' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-surface/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-bp-green to-bp-neon flex items-center justify-center">
            <span className="text-white font-bold text-sm">BP</span>
          </div>
          <span className="text-white/40 text-sm font-light">×</span>
          <span className="text-white font-semibold tracking-tight">Cognition</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-white/50 hover:text-bp-green transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm px-5 py-2 rounded-full bg-bp-green/10 border border-bp-green/20 text-bp-green hover:bg-bp-green/20 transition-all duration-300"
          >
            Get Started
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
