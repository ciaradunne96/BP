'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const useCases = [
  {
    title: 'Autonomous Oil Field Optimisation',
    category: 'Upstream',
    problem: 'BP operates thousands of wells globally, each requiring continuous optimisation of extraction rates, pressure management, and equipment maintenance. Manual engineering cycles create weeks of latency between data insight and operational adjustment.',
    solution: 'Devin autonomously analyses real-time well sensor data, generates optimisation algorithms, and deploys control system updates — creating a closed-loop optimisation cycle that runs 24/7 without human bottlenecks.',
    impact: {
      metric: '12-18%',
      label: 'improvement in production efficiency',
    },
    stats: [
      { value: '$340M', label: 'annual value at risk' },
      { value: '2,400+', label: 'wells optimised' },
      { value: '< 4hrs', label: 'insight-to-action cycle' },
    ],
  },
  {
    title: 'Digital Twin Acceleration',
    category: 'Operations',
    problem: 'Building and maintaining digital twins of BP\'s refineries and offshore platforms requires enormous engineering effort — each twin demands custom physics models, sensor integrations, and continuous calibration against live data.',
    solution: 'Windsurf and Devin CLI enable engineering teams to rapidly prototype, test, and deploy digital twin components. Devin autonomously handles sensor mapping, model calibration, and drift correction.',
    impact: {
      metric: '10×',
      label: 'faster digital twin deployment',
    },
    stats: [
      { value: '85%', label: 'less manual calibration' },
      { value: '15', label: 'new twins per quarter' },
      { value: '99.7%', label: 'model accuracy maintained' },
    ],
  },
  {
    title: 'Refinery Incident Prevention',
    category: 'Safety',
    problem: 'Refinery control systems generate millions of data points daily. Identifying anomalous patterns that precede safety incidents requires both deep domain expertise and rapid engineering response to deploy detection models.',
    solution: 'Devin PR Review ensures all safety-critical code meets BP\'s HSSE standards. Devin builds and deploys anomaly detection models that continuously learn from operational data, while DeepWiki preserves institutional safety knowledge.',
    impact: {
      metric: '67%',
      label: 'reduction in unplanned shutdowns',
    },
    stats: [
      { value: '< 30s', label: 'anomaly detection time' },
      { value: '$180M', label: 'incident cost avoidance' },
      { value: '24/7', label: 'autonomous monitoring' },
    ],
  },
  {
    title: 'Energy Trading Optimisation',
    category: 'Trading',
    problem: 'BP\'s trading arm operates across global energy markets with razor-thin margins. Trading algorithm development and deployment cycles are too slow to capitalise on rapidly shifting market dynamics.',
    solution: 'Devin CLI integrates directly into BP\'s trading infrastructure, enabling rapid prototyping and deployment of new trading strategies. Windsurf provides traders\' quantitative teams with an AI-native development environment.',
    impact: {
      metric: '23%',
      label: 'improvement in strategy deployment speed',
    },
    stats: [
      { value: '4→0.5hrs', label: 'strategy deployment time' },
      { value: '$2.1B', label: 'daily trading volume supported' },
      { value: '140+', label: 'strategies active simultaneously' },
    ],
  },
  {
    title: 'Low-Carbon Innovation',
    category: 'Future Energy',
    problem: 'BP\'s transition to low-carbon energy — including sustainable aviation fuel (SAF), EV charging networks, and hydrogen — requires building entirely new technology stacks at startup speed within enterprise constraints.',
    solution: 'Cognition\'s full platform accelerates low-carbon engineering: Devin builds new systems autonomously, Windsurf empowers innovation teams, and DeepWiki ensures knowledge transfer across BP\'s growing renewable portfolio.',
    impact: {
      metric: '3×',
      label: 'faster time-to-market for new energy products',
    },
    stats: [
      { value: '60%', label: 'less engineering overhead' },
      { value: '8', label: 'new products launched per year' },
      { value: '50k+', label: 'EV charge points integrated' },
    ],
  },
]

export default function UseCasesSection() {
  const [activeCase, setActiveCase] = useState(0)

  return (
    <section id="usecases" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium text-bp-green tracking-wider uppercase">
            Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Transformative Use Cases
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Five high-impact scenarios where Cognition delivers measurable
            value across BP&apos;s operations.
          </p>
        </motion.div>

        <div className="glow-line mb-16" />

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Use case selector */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {useCases.map((uc, index) => (
              <button
                key={index}
                onClick={() => setActiveCase(index)}
                className={`text-left px-4 py-3 rounded-xl whitespace-nowrap lg:whitespace-normal transition-all duration-300 shrink-0 ${
                  activeCase === index
                    ? 'bg-bp-green/10 border border-bp-green/30 text-white'
                    : 'border border-transparent text-white/40 hover:text-white/60 hover:bg-white/[0.03]'
                }`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-bp-green/60">
                  {uc.category}
                </span>
                <p className="text-sm font-medium mt-1">{uc.title}</p>
              </button>
            ))}
          </div>

          {/* Use case detail */}
          <motion.div
            key={activeCase}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="glass-panel p-8 lg:p-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-bp-green/60">
                {useCases[activeCase].category}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-8">
              {useCases[activeCase].title}
            </h3>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-red-400/60">
                  Challenge
                </span>
                <p className="text-sm text-white/50 mt-2 leading-relaxed">
                  {useCases[activeCase].problem}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-bp-green/60">
                  Cognition Solution
                </span>
                <p className="text-sm text-white/50 mt-2 leading-relaxed">
                  {useCases[activeCase].solution}
                </p>
              </div>
            </div>

            <div className="border-t border-white/5 pt-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-gradient">
                    {useCases[activeCase].impact.metric}
                  </span>
                  <span className="text-sm text-white/40">
                    {useCases[activeCase].impact.label}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                {useCases[activeCase].stats.map((stat, i) => (
                  <div key={i} className="bg-white/[0.03] rounded-xl p-4 text-center">
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-[10px] text-white/30 mt-1 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
