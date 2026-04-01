'use client'

import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-panel p-12 md:p-20 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,154,68,0.1)_0%,transparent_70%)]" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bp-green/10 border border-bp-green/20 mb-8">
                <div className="w-2 h-2 rounded-full bg-bp-green animate-pulse" />
                <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
                  Ready to Transform
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Build the Future of Energy
                <br />
                <span className="text-gradient">Together</span>
              </h2>

              <p className="text-white/40 max-w-xl mx-auto text-lg mb-10 leading-relaxed">
                Let&apos;s explore how Cognition&apos;s platform can accelerate
                BP&apos;s transformation into the world&apos;s most AI-native
                energy company.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="mailto:partnerships@cognition.ai"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-10 py-4 rounded-full bg-bp-green text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,154,68,0.4)]"
                >
                  <span className="relative z-10">Schedule Executive Briefing</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-bp-green to-bp-green-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.a>
                <motion.a
                  href="mailto:partnerships@cognition.ai"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-4 rounded-full border border-white/10 text-white/70 font-medium text-sm hover:border-bp-green/30 hover:text-white transition-all duration-300"
                >
                  Request Technical Deep Dive
                </motion.a>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5">
                <div className="grid grid-cols-3 gap-8">
                  {[
                    { value: '< 2 weeks', label: 'Pilot deployment' },
                    { value: '24/7', label: 'Engineering coverage' },
                    { value: 'Enterprise', label: 'Security & compliance' },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="text-lg font-bold text-white">{item.value}</div>
                      <div className="text-[10px] text-white/30 mt-1 uppercase tracking-wider">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex items-center justify-center gap-3 text-white/20 text-sm">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-bp-green to-bp-neon flex items-center justify-center">
              <span className="text-white font-bold text-[8px]">BP</span>
            </div>
            <span>×</span>
            <span className="font-medium">Cognition</span>
            <span className="mx-2">·</span>
            <span>Confidential</span>
            <span className="mx-2">·</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
