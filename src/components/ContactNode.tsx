import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Contact } from '../types'
import { cn } from '../lib/cn'

type ContactNodeProps = {
  contact: Contact
  dimmed: boolean
  highlighted: boolean
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}

export function ContactNode({
  contact,
  dimmed,
  highlighted,
  onHover,
  onSelect,
}: ContactNodeProps) {
  const [imgFailed, setImgFailed] = useState(!contact.photo)
  const floatDelay = (contact.name.length % 7) * 0.35
  const isUrgent = contact.state === 'waitingYou'
  const isUnread = contact.unread > 0
  const isWaitingThem = contact.state === 'waitingThem'
  const isDormant = contact.state === 'dormant'
  const isUpcoming = contact.state === 'upcoming'

  return (
    <div
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${contact.position.x}%`, top: `${contact.position.y}%` }}
    >
      <motion.button
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 text-left"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{
          opacity: dimmed ? 0.15 : isDormant ? 0.55 : 1,
          scale: highlighted ? 1.06 : 1,
          y: [0, -5, 0],
        }}
        transition={{
          opacity: { duration: 0.45 },
          scale: { type: 'spring', stiffness: 280, damping: 20 },
          y: {
            duration: 5.2 + floatDelay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: floatDelay,
          },
        }}
        onMouseEnter={() => onHover(contact.id)}
        onMouseLeave={() => onHover(null)}
        onClick={() => onSelect(contact.id)}
      >
        <div className="flex flex-col items-center gap-1.5">
          <div className="relative" style={{ width: contact.size, height: contact.size }}>
            {isUnread && (
              <span
                className="absolute -inset-1 rounded-full"
                style={{
                  boxShadow: isUrgent
                    ? '0 0 18px 4px rgba(224,122,95,0.28)'
                    : '0 0 16px 3px rgba(107,154,196,0.28)',
                }}
              />
            )}
            {isWaitingThem && (
              <span className="pointer-events-none absolute -inset-[5px] rounded-full border border-dashed border-[#c4b8aa]" />
            )}
            <div
              className={cn(
                'relative h-full w-full overflow-hidden rounded-full bg-[#efe8de] shadow-[0_8px_20px_rgba(70,55,40,0.12)] ring-1 ring-white/80',
                isUrgent && 'ring-[2.5px] ring-coral/70',
                isUnread && !isUrgent && 'ring-2 ring-sky/55',
              )}
            >
              {contact.photo && !imgFailed ? (
                <img
                  src={contact.photo}
                  alt={contact.name}
                  className="h-full w-full object-cover"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[13px] font-semibold text-[#6d655c]">
                  {contact.initials}
                </div>
              )}
            </div>
            {isUnread && (
              <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-ink px-1 text-[9px] font-semibold text-white">
                {contact.unread}
              </span>
            )}
            {isUrgent && (
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[#e07a5f] ring-2 ring-[#f5f1eb]" />
            )}
            {isUpcoming && (
              <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#eadfd3]">
                <CalendarIcon />
              </span>
            )}
          </div>
          <span className="text-[12px] font-medium tracking-[-0.01em] text-ink">
            {contact.firstName}
          </span>
        </div>
      </motion.button>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="15" rx="3" stroke="#6d655c" strokeWidth="1.6" />
      <path d="M8 3.5v4M16 3.5v4M3.5 10h17" stroke="#6d655c" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
