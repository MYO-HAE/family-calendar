'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { addWeeks, subWeeks, addDays, subDays, addMonths, subMonths } from 'date-fns'
import { Header } from '@/components/Header'
import { WeekView } from '@/components/WeekView'
import { MemberLegend } from '@/components/MemberAvatar'
import { ViewMode, CalendarEvent, familyMembers } from '@/lib/types'
import { formatWeekRange, formatDate } from '@/lib/utils'

// Sample events for demo
const sampleEvents: CalendarEvent[] = [
  {
    id: '1',
    memberId: 'kaitlyn',
    title: '학교',
    startTime: new Date(2026, 1, 4, 8, 0),
    endTime: new Date(2026, 1, 4, 15, 0),
    category: 'school',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    memberId: 'aaron',
    title: '학교',
    startTime: new Date(2026, 1, 4, 8, 0),
    endTime: new Date(2026, 1, 4, 15, 0),
    category: 'school',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    memberId: 'david',
    title: '미팅',
    startTime: new Date(2026, 1, 4, 10, 0),
    endTime: new Date(2026, 1, 4, 11, 0),
    category: 'work',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    memberId: 'kaitlyn',
    title: '학원',
    startTime: new Date(2026, 1, 4, 16, 0),
    endTime: new Date(2026, 1, 4, 18, 0),
    category: 'activity',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    memberId: 'seoyoung',
    title: '요가',
    startTime: new Date(2026, 1, 4, 9, 0),
    endTime: new Date(2026, 1, 4, 10, 0),
    category: 'activity',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<ViewMode>('week')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [events] = useState<CalendarEvent[]>(sampleEvents)

  const handlePrev = () => {
    switch (viewMode) {
      case 'day':
        setCurrentDate((d) => subDays(d, 1))
        break
      case 'week':
        setCurrentDate((d) => subWeeks(d, 1))
        break
      case 'month':
        setCurrentDate((d) => subMonths(d, 1))
        break
    }
  }

  const handleNext = () => {
    switch (viewMode) {
      case 'day':
        setCurrentDate((d) => addDays(d, 1))
        break
      case 'week':
        setCurrentDate((d) => addWeeks(d, 1))
        break
      case 'month':
        setCurrentDate((d) => addMonths(d, 1))
        break
    }
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  const handleAddEvent = () => {
    // TODO: Open add event modal
    console.log('Add event')
  }

  const handleToggleMember = (id: string) => {
    setSelectedMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    )
  }

  const getTitle = () => {
    switch (viewMode) {
      case 'week':
        return formatWeekRange(currentDate)
      case 'day':
        return formatDate(currentDate)
      default:
        return formatWeekRange(currentDate)
    }
  }

  const filteredEvents =
    selectedMembers.length === 0
      ? events
      : events.filter((e) => selectedMembers.includes(e.memberId))

  return (
    <main className="min-h-screen p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <Header
        title={getTitle()}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onAddEvent={handleAddEvent}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <MemberLegend
          selectedMembers={selectedMembers}
          onToggleMember={handleToggleMember}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode + currentDate.toISOString()}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {viewMode === 'week' && (
            <WeekView
              currentDate={currentDate}
              events={filteredEvents}
              onEventClick={(e) => console.log('Event clicked:', e)}
              onSlotClick={(d, h) => console.log('Slot clicked:', d, h)}
            />
          )}
          {viewMode === 'day' && (
            <div className="glass rounded-2xl p-8 text-center text-slate-400">
              Day view coming in Night 2
            </div>
          )}
          {viewMode === 'month' && (
            <div className="glass rounded-2xl p-8 text-center text-slate-400">
              Month view coming in Night 3
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center text-xs text-slate-500"
      >
        Made with ❤️ for the Kim Family
      </motion.footer>
    </main>
  )
}
