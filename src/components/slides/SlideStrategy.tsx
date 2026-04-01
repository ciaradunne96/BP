'use client'

import { motion } from 'framer-motion'

const pillars = [
  {
    title: 'AI at Scale',
    icon: '⚡',
    bp: 'Deploy AI across every business unit, beyond isolated pilots.',
    cognition: 'Devin autonomously builds and deploys AI pipelines — months become days.',
  },
  {
    title: 'Digital Twin Operations',
    icon: '🔮',
    bp: 'Real-time digital replicas to predict failures and optimise performance.',
    cognition: 'Windsurf + Devin CLI accelerate twin development by 10×.',
  },
  {
    title: 'Integrated Energy Systems',
    icon: '🌍',
    bp: 'Bridge oil & gas with renewables, hydrogen, and EV infrastructure.',
    cognition: 'Engineering velocity to integrate heterogeneous energy systems at scale.',
  },
  {
    title: 'Safety & Reliability',
    icon: '🛡️',
    bp: 'Highest safety standards across 60,000+ employees globally.',
    cognition: 'PR Review enforces safety-critical code standards autonomously.',
  },
]

export default function SlideStrategy() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
          Strategic Alignment
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
          Accelerating BP&apos;s Transformation
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            className="glass-panel p-6"
          >
            <div className="flex items-start gap-4">
              <div className="text-2xl mt-0.5">{pillar.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">{pillar.title}</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-[9px] font-semibold text-white/30 uppercase tracking-widest">BP</span>
                    <p className="text-sm text-white/40 mt-0.5">{pillar.bp}</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-semibold text-bp-green/60 uppercase tracking-widest">Cognition</span>
                    <p className="text-sm text-white/60 mt-0.5">{pillar.cognition}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
