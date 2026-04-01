'use client'

import { motion } from 'framer-motion'

export default function SlideHero() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bp-green/10 border border-bp-green/20 mb-8">
          <div className="w-2 h-2 rounded-full bg-bp-green animate-pulse" />
          <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
            Executive Briefing · Confidential
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-8"
      >
        <span className="text-white">Rewiring BP&apos;s</span>
        <br />
        <span className="text-white">Digital Core for the</span>
        <br />
        <span className="text-gradient">AI-Native Energy Era</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl text-white/40 max-w-3xl mx-auto leading-relaxed mb-12"
      >
        Cognition transforms BP&apos;s AI and data foundation into autonomous,
        scalable engineering output across the global energy value chain.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16"
      >
        {[
          { value: '5', label: 'Product surfaces' },
          { value: '10×', label: 'Engineering velocity' },
          { value: '$500M+', label: 'Value opportunity' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl font-bold text-gradient">{stat.value}</div>
            <div className="text-[10px] text-white/30 mt-2 uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
