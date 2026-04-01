'use client'

import { useState, useEffect, useCallback, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Slide {
  id: string
  label: string
  content: ReactNode
}

interface PresentationModeProps {
  slides: Slide[]
  isActive: boolean
  onExit: () => void
}

export default function PresentationMode({ slides, isActive, onExit }: PresentationModeProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= slides.length) return
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
  }, [currentSlide, slides.length])

  const next = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(prev => prev + 1)
    }
  }, [currentSlide, slides.length])

  const prev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide(prev => prev - 1)
    }
  }, [currentSlide])

  useEffect(() => {
    if (!isActive) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault()
          prev()
          break
        case 'Escape':
          e.preventDefault()
          onExit()
          break
        case 'Home':
          e.preventDefault()
          goToSlide(0)
          break
        case 'End':
          e.preventDefault()
          goToSlide(slides.length - 1)
          break
      }

      // Number keys 1-9 for direct slide access
      const num = parseInt(e.key)
      if (num >= 1 && num <= slides.length) {
        e.preventDefault()
        goToSlide(num - 1)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isActive, next, prev, onExit, goToSlide, slides.length])

  // Enter/exit fullscreen
  useEffect(() => {
    if (isActive) {
      document.documentElement.requestFullscreen?.().catch(() => {})
      document.body.style.overflow = 'hidden'
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {})
      }
      document.body.style.overflow = ''
      setCurrentSlide(0)
    }
  }, [isActive])

  if (!isActive) return null

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
  }

  const progress = ((currentSlide + 1) / slides.length) * 100

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-surface-light/50 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-bp-green to-bp-neon flex items-center justify-center">
            <span className="text-white font-bold text-[7px]">BP</span>
          </div>
          <span className="text-white/30 text-xs">×</span>
          <span className="text-white/60 text-xs font-medium">Cognition</span>
          <span className="text-white/20 text-xs mx-2">|</span>
          <span className="text-white/40 text-xs">Presentation Mode</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-white/30 text-xs font-mono">
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={onExit}
            className="text-xs text-white/30 hover:text-white/60 transition-colors px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10"
          >
            ESC to exit
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-bp-green to-bp-neon"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Slide content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 overflow-y-auto"
          >
            <div className="min-h-full flex items-center justify-center p-8">
              <div className="w-full max-w-6xl">
                {slides[currentSlide].content}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Nav arrows */}
        {currentSlide > 0 && (
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        {currentSlide < slides.length - 1 && (
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* Bottom slide picker */}
      <div className="flex items-center justify-center gap-2 px-6 py-3 bg-surface-light/50 border-t border-white/5">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className={`group flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-300 ${
              index === currentSlide
                ? 'bg-bp-green/10 border border-bp-green/30'
                : 'border border-transparent hover:bg-white/5'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full transition-colors ${
              index === currentSlide ? 'bg-bp-green' : 'bg-white/20 group-hover:bg-white/40'
            }`} />
            <span className={`text-[10px] font-medium transition-colors ${
              index === currentSlide ? 'text-bp-green' : 'text-white/30 group-hover:text-white/50'
            }`}>
              {slide.label}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
