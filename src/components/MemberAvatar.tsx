'use client'

import { motion } from 'framer-motion'
import { familyMembers, FamilyMember } from '@/lib/types'
import { cn } from '@/lib/utils'

interface MemberAvatarProps {
  member: FamilyMember
  size?: 'sm' | 'md' | 'lg'
  selected?: boolean
  onClick?: () => void
}

const sizes = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
}

export function MemberAvatar({ member, size = 'md', selected, onClick }: MemberAvatarProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'rounded-full flex items-center justify-center transition-all duration-200',
        sizes[size],
        selected ? 'ring-2 ring-white ring-offset-2 ring-offset-background' : '',
        onClick ? 'cursor-pointer hover-glow' : 'cursor-default'
      )}
      style={{ backgroundColor: member.color }}
    >
      <span>{member.emoji}</span>
    </motion.button>
  )
}

interface MemberLegendProps {
  selectedMembers?: string[]
  onToggleMember?: (id: string) => void
}

export function MemberLegend({ selectedMembers, onToggleMember }: MemberLegendProps) {
  const allSelected = !selectedMembers || selectedMembers.length === 0

  return (
    <motion.div 
      className="flex items-center gap-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {familyMembers.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          className="flex items-center gap-2"
        >
          <MemberAvatar
            member={member}
            size="sm"
            selected={allSelected || selectedMembers?.includes(member.id)}
            onClick={onToggleMember ? () => onToggleMember(member.id) : undefined}
          />
          <span className="text-sm text-slate-300 hidden sm:inline">{member.name}</span>
        </motion.div>
      ))}
    </motion.div>
  )
}
