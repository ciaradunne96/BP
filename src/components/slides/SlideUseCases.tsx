'use client'

import { motion } from 'framer-motion'

const useCases = [
  {
    title: 'Autonomous Oil Field Optimisation',
    category: 'Upstream',
    metric: '12-18%',
    label: 'production efficiency gain',
    value: '$340M annual value',
  },
  {
    title: 'Digital Twin Acceleration',
    category: 'Operations',
    metric: '10×',
    label: 'faster deployment',
    value: '15 new twins/quarter',
  },
  {
    title: 'Refinery Incident Prevention',
    category: 'Safety',
    metric: '67%',
    label: 'fewer unplanned shutdowns',
    value: '$180M cost avoidance',
  },
  {
    title: 'Energy Trading Optimisation',
    category: 'Trading',
    metric: '23%',
    label: 'faster strategy deployment',
    value: '$2.1B daily volume',
  },
  {
    title: 'Low-Carbon Innovation',
    category: 'Future Energy',
    metric: '3×',
    label: 'faster time-to-market',
    value: '50k+ EV charge points',
  },
]

export default function SlideUseCases() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
          Impact
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
          Transformative Use Cases
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-4">
        {useCases.map((uc, i) => (
          <motion.div
            key={uc.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            className="glass-panel p-5 text-center"
          >
            <span className="text-[9px] font-semibold text-bp-green/60 uppercase tracking-widest">
              {uc.category}
            </span>
            <div className="text-3xl font-bold text-gradient mt-3 mb-1">{uc.metric}</div>
            <p className="text-xs text-white/40 mb-4">{uc.label}</p>
            <div className="h-px bg-white/5 mb-3" />
            <p className="text-[11px] text-white/60 font-medium leading-snug">{uc.title}</p>
            <p className="text-[10px] text-white/30 mt-1">{uc.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
