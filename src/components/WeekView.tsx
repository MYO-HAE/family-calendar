'use client'

import { motion } from 'framer-motion'
import { format, isToday, isSameDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import { CalendarEvent, familyMembers, categories } from '@/lib/types'
import { cn, getWeekDays, hours } from '@/lib/utils'

interface WeekViewProps {
  currentDate: Date
  events: CalendarEvent[]
  onEventClick?: (event: CalendarEvent) => void
  onSlotClick?: (date: Date, hour: number) => void
}

export function WeekView({ currentDate, events, onEventClick, onSlotClick }: WeekViewProps) {
  const days = getWeekDays(currentDate)

  const getEventsForSlot = (day: Date, hour: number) => {
    return events.filter((event) => {
      const eventDate = new Date(event.startTime)
      const eventHour = eventDate.getHours()
      return isSameDay(eventDate, day) && eventHour === hour
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-2xl overflow-hidden"
    >
      {/* Day Headers */}
      <div className="grid grid-cols-8 border-b border-white/10">
        <div className="p-3 text-center text-sm text-slate-500">시간</div>
        {days.map((day, index) => (
          <motion.div
            key={day.toISOString()}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            className={cn(
              'p-3 text-center border-l border-white/10',
              isToday(day) && 'bg-accent/20'
            )}
          >
            <div className="text-xs text-slate-400 uppercase">
              {format(day, 'EEE', { locale: ko })}
            </div>
            <div
              className={cn(
                'text-lg font-semibold mt-1',
                isToday(day) ? 'text-accent' : 'text-white'
              )}
            >
              {format(day, 'd')}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Time Grid */}
      <div className="max-h-[600px] overflow-y-auto">
        {hours.map((hour, hourIndex) => (
          <div key={hour} className="grid grid-cols-8 border-b border-white/5">
            {/* Hour Label */}
            <div className="p-2 text-right text-xs text-slate-500 pr-3">
              {hour.toString().padStart(2, '0')}:00
            </div>

            {/* Day Slots */}
            {days.map((day, dayIndex) => {
              const slotEvents = getEventsForSlot(day, hour)
              
              return (
                <motion.div
                  key={`${day.toISOString()}-${hour}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (hourIndex * 7 + dayIndex) * 0.002 }}
                  onClick={() => onSlotClick?.(day, hour)}
                  className={cn(
                    'min-h-[48px] border-l border-white/5 p-1 cursor-pointer transition-colors',
                    'hover:bg-white/5',
                    isToday(day) && 'bg-accent/5'
                  )}
                >
                  {slotEvents.map((event) => {
                    const member = familyMembers.find((m) => m.id === event.memberId)
                    const category = categories[event.category]
                    
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          onEventClick?.(event)
                        }}
                        className="rounded-md p-1.5 text-xs font-medium cursor-pointer mb-1 truncate"
                        style={{
                          backgroundColor: `${member?.color}20`,
                          borderLeft: `3px solid ${member?.color}`,
                        }}
                      >
                        <div className="flex items-center gap-1">
                          <span>{member?.emoji}</span>
                          <span className="truncate">{event.title}</span>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              )
            })}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
