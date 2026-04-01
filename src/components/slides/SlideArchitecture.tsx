'use client'

import { motion } from 'framer-motion'

export default function SlideArchitecture() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
          Architecture
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
          The Integration Layer
        </h2>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-3">
        {/* Top Layer */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel border-blue-500/20 bg-blue-500/5 p-5"
        >
          <div className="text-[9px] font-semibold uppercase tracking-widest text-blue-400/60 mb-3">
            BP Business Systems
          </div>
          <div className="grid grid-cols-4 gap-3">
            {['Upstream', 'Trading', 'Retail', 'Low Carbon'].map((item) => (
              <div key={item} className="bg-white/[0.03] rounded-lg p-3 text-center border border-white/5">
                <span className="text-xs font-semibold text-white">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Connectors */}
        <div className="flex justify-around">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="w-px h-4 bg-gradient-to-b from-blue-500/20 to-bp-green/30"
            />
          ))}
        </div>

        {/* Middle Layer - Cognition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel border-bp-green/30 bg-bp-green/5 p-5 ring-1 ring-bp-green/20 shadow-[0_0_60px_rgba(0,154,68,0.08)]"
        >
          <div className="text-[9px] font-semibold uppercase tracking-widest text-bp-green/60 mb-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-bp-green animate-pulse" />
            Cognition Platform
          </div>
          <div className="grid grid-cols-5 gap-3">
            {['Devin', 'Windsurf', 'Devin CLI', 'PR Review', 'DeepWiki'].map((item) => (
              <div key={item} className="bg-bp-green/5 rounded-lg p-3 text-center border border-bp-green/10">
                <span className="text-xs font-semibold text-bp-green">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Connectors */}
        <div className="flex justify-around">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="w-px h-4 bg-gradient-to-b from-bp-green/30 to-purple-500/20"
            />
          ))}
        </div>

        {/* Bottom Layer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-panel border-purple-500/20 bg-purple-500/5 p-5"
        >
          <div className="text-[9px] font-semibold uppercase tracking-widest text-purple-400/60 mb-3">
            Data + Infrastructure
          </div>
          <div className="grid grid-cols-4 gap-3">
            {['IoT Sensors', 'Digital Twins', 'Cloud (Azure/AWS)', 'AI Models'].map((item) => (
              <div key={item} className="bg-white/[0.03] rounded-lg p-3 text-center border border-white/5">
                <span className="text-xs font-semibold text-white">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
