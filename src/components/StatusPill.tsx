import { motion } from 'framer-motion'
import type { StatusFilter } from '../types'
import { cn } from '../lib/cn'

type StatusPillProps = {
  waitingYou: number
  followUps: number
  unread: number
  active: StatusFilter
  onSelect: (filter: StatusFilter) => void
}

export function StatusPill({
  waitingYou,
  followUps,
  unread,
  active,
  onSelect,
}: StatusPillProps) {
  const items: { id: Exclude<StatusFilter, null>; label: string; value: number }[] = [
    { id: 'waitingYou', label: 'waiting on you', value: waitingYou },
    { id: 'followUps', label: 'follow-ups', value: followUps },
    { id: 'unread', label: 'unread', value: unread },
  ]

  return (
    <motion.div
      className="pointer-events-auto absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/80 bg-white/72 px-2 py-1.5 shadow-[0_12px_40px_rgba(70,50,30,0.12)] backdrop-blur-xl"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.45 }}
    >
      {items.map((item, i) => (
        <span key={item.id} className="flex items-center">
          {i > 0 && <span className="mx-1 text-[11px] text-[#d0c8bd]">•</span>}
          <button
            type="button"
            onClick={() => onSelect(active === item.id ? null : item.id)}
            className={cn(
              'rounded-full px-3 py-1 text-[12.5px] font-medium text-[#5c564e] transition-colors',
              active === item.id && 'bg-ink text-white',
            )}
          >
            <span className="font-semibold">{item.value}</span> {item.label}
          </button>
        </span>
      ))}
    </motion.div>
  )
}
