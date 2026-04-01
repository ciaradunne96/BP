'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const layers = {
  top: {
    label: 'BP Business Systems',
    color: 'border-blue-500/30 bg-blue-500/5',
    items: [
      { name: 'Upstream', desc: 'Exploration & Production' },
      { name: 'Trading', desc: 'Energy Markets' },
      { name: 'Retail', desc: 'Fuel & Convenience' },
      { name: 'Low Carbon', desc: 'Renewables & EV' },
    ],
  },
  middle: {
    label: 'Cognition Platform',
    color: 'border-bp-green/30 bg-bp-green/5',
    items: [
      { name: 'Devin', desc: 'Autonomous Engineer' },
      { name: 'Windsurf', desc: 'AI-Native IDE' },
      { name: 'Devin CLI', desc: 'Workflow Engine' },
      { name: 'PR Review', desc: 'Safety Layer' },
      { name: 'DeepWiki', desc: 'Knowledge System' },
    ],
  },
  bottom: {
    label: 'Data + Infrastructure',
    color: 'border-purple-500/30 bg-purple-500/5',
    items: [
      { name: 'IoT Sensors', desc: '50M+ data points/day' },
      { name: 'Digital Twins', desc: 'Real-time replicas' },
      { name: 'Cloud', desc: 'Azure / AWS' },
      { name: 'AI Models', desc: 'ML pipelines' },
    ],
  },
}

function DataFlowParticle({ delay, left }: { delay: number; left: string }) {
  return (
    <motion.div
      className="absolute w-1.5 h-1.5 rounded-full bg-bp-neon/60"
      style={{ left }}
      initial={{ bottom: '0%', opacity: 0 }}
      animate={{
        bottom: ['0%', '50%', '100%'],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export default function ArchitectureSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <section id="architecture" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
            Architecture
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            The Integration Layer
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Cognition sits at the centre of BP&apos;s technology stack — connecting
            business systems to data infrastructure through autonomous engineering.
          </p>
        </motion.div>

        <div className="glow-line mb-16" />

        <div className="relative">
          {/* Data flow particles */}
          {mounted && (
            <div className="absolute inset-0 z-10 pointer-events-none">
              {[10, 25, 40, 55, 70, 85].map((left, i) => (
                <DataFlowParticle key={i} delay={i * 0.5} left={`${left}%`} />
              ))}
            </div>
          )}

          {/* Top Layer */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`glass-panel ${layers.top.color} p-6 mb-4`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-widest text-blue-400/60 mb-4">
              {layers.top.label}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {layers.top.items.map((item) => (
                <div key={item.name} className="bg-white/[0.03] rounded-xl p-4 text-center border border-white/5">
                  <div className="text-sm font-semibold text-white">{item.name}</div>
                  <div className="text-[10px] text-white/30 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Connection lines */}
          <div className="flex justify-around py-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-px h-6 bg-gradient-to-b from-blue-500/20 to-bp-green/20" />
            ))}
          </div>

          {/* Middle Layer - Cognition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`glass-panel ${layers.middle.color} p-6 mb-4 ring-1 ring-bp-green/20 shadow-[0_0_60px_rgba(0,154,68,0.08)]`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-widest text-bp-green/60 mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-bp-green animate-pulse" />
              {layers.middle.label}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {layers.middle.items.map((item) => (
                <div key={item.name} className="bg-bp-green/5 rounded-xl p-4 text-center border border-bp-green/10 hover:border-bp-green/30 transition-colors duration-300">
                  <div className="text-sm font-semibold text-bp-green">{item.name}</div>
                  <div className="text-[10px] text-white/30 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Connection lines */}
          <div className="flex justify-around py-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-px h-6 bg-gradient-to-b from-bp-green/20 to-purple-500/20" />
            ))}
          </div>

          {/* Bottom Layer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`glass-panel ${layers.bottom.color} p-6`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-widest text-purple-400/60 mb-4">
              {layers.bottom.label}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {layers.bottom.items.map((item) => (
                <div key={item.name} className="bg-white/[0.03] rounded-xl p-4 text-center border border-white/5">
                  <div className="text-sm font-semibold text-white">{item.name}</div>
                  <div className="text-[10px] text-white/30 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Flow direction label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="absolute -right-4 md:right-[-80px] top-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
          >
            <div className="text-[9px] font-semibold text-white/20 uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">
              Data Flow
            </div>
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="12" height="16" viewBox="0 0 12 16" className="text-bp-green/40 rotate-180">
                <path d="M6 0L12 10H0L6 0Z" fill="currentColor" />
                <path d="M5 10H7V16H5V10Z" fill="currentColor" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
