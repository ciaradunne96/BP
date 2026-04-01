'use client'

import { motion } from 'framer-motion'

export default function SlideCTA() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Build the Future of Energy
          <br />
          <span className="text-gradient">Together</span>
        </h2>

        <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed mb-16">
          Let&apos;s explore how Cognition&apos;s platform can accelerate
          BP&apos;s transformation into the world&apos;s most AI-native energy company.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-16"
      >
        {[
          { value: '< 2 weeks', label: 'Pilot deployment' },
          { value: '24/7', label: 'Engineering coverage' },
          { value: 'Enterprise', label: 'Security & compliance' },
        ].map((item, i) => (
          <div key={i} className="glass-panel p-6">
            <div className="text-2xl font-bold text-white">{item.value}</div>
            <div className="text-[10px] text-white/30 mt-2 uppercase tracking-wider">{item.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="text-sm text-white/20 uppercase tracking-widest mb-2">Next Steps</div>
        <div className="flex items-center gap-6">
          <div className="glass-panel px-6 py-3">
            <span className="text-sm text-white/60">1. Executive Briefing</span>
          </div>
          <div className="text-white/20">→</div>
          <div className="glass-panel px-6 py-3">
            <span className="text-sm text-white/60">2. Technical Deep Dive</span>
          </div>
          <div className="text-white/20">→</div>
          <div className="glass-panel px-6 py-3 border-bp-green/20">
            <span className="text-sm text-bp-green">3. Pilot Deployment</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 text-white/20 text-xs"
      >
        partnerships@cognition.ai · Confidential · 2026
      </motion.div>
    </div>
  )
}
