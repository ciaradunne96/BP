'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const products = [
  {
    name: 'Devin',
    tagline: 'Autonomous engineer for building and maintaining BP\'s digital infrastructure',
    icon: '🤖',
    color: 'from-bp-green to-emerald-400',
    details: {
      description: 'Devin is the world\'s first fully autonomous AI software engineer. For BP, Devin operates as a tireless engineering resource that can independently build, debug, and deploy complex systems across the energy value chain.',
      capabilities: [
        'Autonomous pipeline development for upstream data processing',
        'Self-healing infrastructure management across global operations',
        'Automated integration of third-party energy management systems',
        'End-to-end feature development with zero human intervention',
      ],
      metric: '40+ engineering hours saved per deployment cycle',
    },
  },
  {
    name: 'Windsurf',
    tagline: 'Unified development environment for global energy systems',
    icon: '🌊',
    color: 'from-cyan-400 to-blue-500',
    details: {
      description: 'Windsurf gives BP\'s engineering teams an AI-native IDE that understands the full context of BP\'s codebase, infrastructure, and operational constraints — enabling engineers to move 10× faster with complete situational awareness.',
      capabilities: [
        'Context-aware code generation for energy-specific frameworks',
        'Real-time collaboration across distributed engineering teams',
        'Integrated safety and compliance checking during development',
        'Deep understanding of BP\'s proprietary systems and APIs',
      ],
      metric: '10× developer velocity improvement across teams',
    },
  },
  {
    name: 'Devin CLI',
    tagline: 'Programmatic control of engineering and simulation workflows',
    icon: '⚙️',
    color: 'from-violet-400 to-purple-500',
    details: {
      description: 'Devin CLI enables BP to embed autonomous engineering capabilities directly into their CI/CD pipelines, simulation workflows, and operational automation — bringing AI engineering to every corner of the operation.',
      capabilities: [
        'Batch execution of reservoir simulation model updates',
        'Automated infrastructure scaling for trading platforms',
        'Programmatic digital twin synchronisation pipelines',
        'Scheduled compliance auditing and remediation workflows',
      ],
      metric: '85% reduction in manual workflow orchestration',
    },
  },
  {
    name: 'Devin PR Review',
    tagline: 'AI-powered safety, compliance, and reliability layer',
    icon: '🔍',
    color: 'from-amber-400 to-orange-500',
    details: {
      description: 'Every line of code at BP carries safety implications. Devin PR Review provides an autonomous, always-on review layer that catches compliance violations, safety risks, and reliability issues before they reach production.',
      capabilities: [
        'Automated HSSE compliance checking on every pull request',
        'Detection of safety-critical logic errors in control systems',
        'Performance regression identification across energy platforms',
        'Regulatory alignment verification (ISO 27001, IEC 62443)',
      ],
      metric: '99.2% safety-critical issue detection rate',
    },
  },
  {
    name: 'DeepWiki',
    tagline: 'Living knowledge system for BP\'s engineering organisation',
    icon: '📚',
    color: 'from-rose-400 to-pink-500',
    details: {
      description: 'DeepWiki transforms BP\'s vast, distributed engineering knowledge into a living, searchable intelligence system. Engineers get instant answers about any system, process, or decision — eliminating knowledge silos.',
      capabilities: [
        'Auto-generated documentation from BP\'s entire codebase',
        'Institutional knowledge preservation across workforce transitions',
        'Cross-team discovery of reusable components and patterns',
        'Real-time synchronisation with evolving systems and architectures',
      ],
      metric: '70% reduction in onboarding time for new engineers',
    },
  },
]

export default function ProductSection() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section id="platform" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
            Platform
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Five Surfaces of Intelligence
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Each product in Cognition&apos;s platform addresses a distinct layer
            of BP&apos;s engineering ecosystem.
          </p>
        </motion.div>

        <div className="glow-line mb-16" />

        <div className="grid gap-4">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                onClick={() => setExpanded(expanded === index ? null : index)}
                className={`glass-panel p-6 cursor-pointer transition-all duration-500 group ${
                  expanded === index
                    ? 'border-bp-green/30 bg-white/[0.06] shadow-[0_0_60px_rgba(0,154,68,0.1)]'
                    : 'hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {product.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-bp-green transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-white/40 mt-0.5">
                        {product.tagline}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-white/30"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                </div>

                <AnimatePresence>
                  {expanded === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-white/5">
                        <p className="text-sm text-white/60 leading-relaxed mb-6">
                          {product.details.description}
                        </p>
                        <div className="grid md:grid-cols-2 gap-3 mb-6">
                          {product.details.capabilities.map((cap, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-bp-green mt-2 shrink-0" />
                              <span className="text-xs text-white/50">{cap}</span>
                            </div>
                          ))}
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bp-green/10 border border-bp-green/20">
                          <span className="text-xs font-semibold text-bp-green">
                            {product.details.metric}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
