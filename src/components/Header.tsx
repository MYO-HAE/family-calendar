'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, Calendar } from 'lucide-react'
import { ViewMode } from '@/lib/types'
import { cn } from '@/lib/utils'

interface HeaderProps {
  title: string
  subtitle?: string
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
  onPrev: () => void
  onNext: () => void
  onToday: () => void
  onAddEvent: () => void
}

const viewModes: { value: ViewMode; label: string }[] = [
  { value: 'day', label: '일' },
  { value: 'week', label: '주' },
  { value: 'month', label: '월' },
]

export function Header({
  title,
  subtitle,
  viewMode,
  onViewModeChange,
  onPrev,
  onNext,
  onToday,
  onAddEvent,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-4 mb-4"
    >
      <div className="flex items-center justify-between mb-4">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center"
          >
            <Calendar className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold gradient-text">김씨네 캘린더</h1>
            <p className="text-xs text-slate-400">Kim Family Calendar</p>
          </div>
        </div>

        {/* Add Event Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddEvent}
          className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover rounded-xl font-medium transition-colors hover-glow"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">일정 추가</span>
        </motion.button>
      </div>

      <div className="flex items-center justify-between">
        {/* Navigation */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onPrev}
            className="p-2 rounded-lg bg-background-hover hover:bg-slate-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToday}
            className="px-3 py-1.5 rounded-lg bg-background-hover hover:bg-slate-600 text-sm font-medium transition-colors"
          >
            오늘
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onNext}
            className="p-2 rounded-lg bg-background-hover hover:bg-slate-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>

          <AnimatePresence mode="wait">
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="ml-3"
            >
              <h2 className="text-lg font-semibold">{title}</h2>
              {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 p-1 bg-background rounded-lg">
          {viewModes.map((mode) => (
            <motion.button
              key={mode.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewModeChange(mode.value)}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
                viewMode === mode.value
                  ? 'bg-accent text-white'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              {mode.label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.header>
  )
}
