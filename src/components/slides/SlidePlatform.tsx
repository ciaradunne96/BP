'use client'

import { motion } from 'framer-motion'

const products = [
  {
    name: 'Devin',
    tagline: 'Autonomous AI software engineer',
    metric: '40+ hrs saved per cycle',
    color: 'from-bp-green to-emerald-400',
    icon: '🤖',
  },
  {
    name: 'Windsurf',
    tagline: 'AI-native development environment',
    metric: '10× developer velocity',
    color: 'from-cyan-400 to-blue-500',
    icon: '🌊',
  },
  {
    name: 'Devin CLI',
    tagline: 'Programmatic workflow engine',
    metric: '85% less manual orchestration',
    color: 'from-violet-400 to-purple-500',
    icon: '⚙️',
  },
  {
    name: 'Devin PR Review',
    tagline: 'Safety & compliance layer',
    metric: '99.2% issue detection',
    color: 'from-amber-400 to-orange-500',
    icon: '🔍',
  },
  {
    name: 'DeepWiki',
    tagline: 'Living knowledge system',
    metric: '70% faster onboarding',
    color: 'from-rose-400 to-pink-500',
    icon: '📚',
  },
]

export default function SlidePlatform() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
          Platform
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
          Five Surfaces of Intelligence
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-4">
        {products.map((product, i) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            className="glass-panel p-5 text-center group hover:border-bp-green/20 transition-all duration-300"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg`}>
              {product.icon}
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">{product.name}</h3>
            <p className="text-[11px] text-white/30 mb-4 leading-relaxed">{product.tagline}</p>
            <div className="px-3 py-1.5 rounded-full bg-bp-green/10 border border-bp-green/20 inline-block">
              <span className="text-[10px] font-semibold text-bp-green">{product.metric}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
