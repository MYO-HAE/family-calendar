// Family member types and data
export interface FamilyMember {
  id: string
  name: string
  nameKo: string
  color: string
  emoji: string
}

export const familyMembers: FamilyMember[] = [
  { id: 'david', name: 'David', nameKo: '민수', color: '#3B82F6', emoji: '👨' },
  { id: 'seoyoung', name: 'Seoyoung', nameKo: '서영', color: '#EC4899', emoji: '👩' },
  { id: 'kaitlyn', name: 'Kaitlyn', nameKo: '희주', color: '#8B5CF6', emoji: '👧' },
  { id: 'aaron', name: 'Aaron', nameKo: '희우', color: '#10B981', emoji: '👦' },
]

export interface CalendarEvent {
  id: string
  memberId: string
  title: string
  startTime: Date
  endTime: Date
  location?: string
  category: 'school' | 'work' | 'activity' | 'appointment' | 'other'
  rrule?: string // Recurring rule (RFC 5545)
  createdAt: Date
  updatedAt: Date
}

export type ViewMode = 'day' | 'week' | 'month'

// Category colors and labels
export const categories = {
  school: { label: '학교', color: '#F59E0B' },
  work: { label: '일', color: '#6366F1' },
  activity: { label: '활동', color: '#10B981' },
  appointment: { label: '예약', color: '#EF4444' },
  other: { label: '기타', color: '#6B7280' },
}
