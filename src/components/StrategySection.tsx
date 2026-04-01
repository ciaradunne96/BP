'use client'

import { motion } from 'framer-motion'

const pillars = [
  {
    title: 'AI at Scale',
    icon: '⚡',
    bpStrategy: 'Deploy AI across every business unit, moving beyond isolated pilots to enterprise-wide intelligence.',
    cognitionRole: 'Devin autonomously builds, tests, and deploys AI pipelines — turning months of integration into days.',
  },
  {
    title: 'Digital Twin Operations',
    icon: '🔮',
    bpStrategy: 'Create real-time digital replicas of physical assets to predict failures and optimise performance.',
    cognitionRole: 'Windsurf and Devin CLI accelerate digital twin development by 10×, enabling continuous simulation refinement.',
  },
  {
    title: 'Integrated Energy Systems',
    icon: '🌍',
    bpStrategy: 'Bridge oil & gas operations with renewables, hydrogen, and EV infrastructure in a unified platform.',
    cognitionRole: 'Cognition\'s platform provides the engineering velocity to integrate heterogeneous energy systems at scale.',
  },
  {
    title: 'Safety & Reliability',
    icon: '🛡️',
    bpStrategy: 'Maintain the highest safety standards across 60,000+ employees and complex global operations.',
    cognitionRole: 'Devin PR Review enforces safety-critical code standards and compliance checks autonomously.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function StrategySection() {
  return (
    <section id="strategy" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
            Strategic Alignment
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Accelerating BP&apos;s Transformation
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Four strategic pillars where Cognition&apos;s AI engineering platform
            directly amplifies BP&apos;s enterprise strategy.
          </p>
        </motion.div>

        <div className="glow-line mb-16" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              className="glass-panel-hover p-8 group cursor-default"
            >
              <div className="flex items-start gap-5">
                <div className="text-3xl mt-1">{pillar.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-bp-green transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] font-semibold text-white/30 uppercase tracking-widest">
                        BP Strategy
                      </span>
                      <p className="text-sm text-white/50 mt-1 leading-relaxed">
                        {pillar.bpStrategy}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-bp-green/60 uppercase tracking-widest">
                        Cognition Accelerator
                      </span>
                      <p className="text-sm text-white/70 mt-1 leading-relaxed">
                        {pillar.cognitionRole}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
