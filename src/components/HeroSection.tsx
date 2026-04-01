'use client'

import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,154,68,0.15)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,255,136,0.08)_0%,transparent_50%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bp-green/10 border border-bp-green/20 mb-8">
            <div className="w-2 h-2 rounded-full bg-bp-green animate-pulse" />
            <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
              Strategic Partnership
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8"
        >
          <span className="text-white">Rewiring BP&apos;s</span>
          <br />
          <span className="text-white">Digital Core for the</span>
          <br />
          <span className="text-gradient">AI-Native Energy Era</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Cognition transforms BP&apos;s AI and data foundation into autonomous,
          scalable engineering output across the global energy value chain.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#platform"
            className="group relative px-8 py-4 rounded-full bg-bp-green text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,154,68,0.4)]"
          >
            <span className="relative z-10">Explore the Platform</span>
            <div className="absolute inset-0 bg-gradient-to-r from-bp-green to-bp-green-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#usecases"
            className="px-8 py-4 rounded-full border border-white/10 text-white/70 font-medium text-sm hover:border-bp-green/30 hover:text-white transition-all duration-300"
          >
            View Use Cases
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 rounded-full bg-bp-green" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
