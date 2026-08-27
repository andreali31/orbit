import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Contact } from '../types'

type ContactHoverCardProps = {
  contact: Contact
  composing: boolean
  onCloseHover: () => void
  onKeepHover: () => void
  onReply: () => void
  onRemind: () => void
  onResolve: () => void
  onSend: (text: string) => void
}

export function ContactHoverCard({
  contact,
  composing,
  onCloseHover,
  onKeepHover,
  onReply,
  onRemind,
  onResolve,
  onSend,
}: ContactHoverCardProps) {
  const [draft, setDraft] = useState('')
  const placeRight = contact.position.x < 55
  const placeBelow = contact.position.y < 42

  return (
    <div
      className={`absolute z-40 w-[280px] ${placeRight ? '' : '-translate-x-full'} ${placeBelow ? '' : '-translate-y-full'}`}
      style={{
        left: `calc(${contact.position.x}% + ${placeRight ? 36 : -36}px)`,
        top: `calc(${contact.position.y}% + ${placeBelow ? 28 : -28}px)`,
      }}
      onMouseEnter={onKeepHover}
      onMouseLeave={onCloseHover}
    >
      <motion.div
        className="overflow-hidden rounded-lg border border-white/70 bg-white/72 shadow-[0_18px_50px_rgba(70,50,30,0.14)] backdrop-blur-2xl"
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 6, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      >
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{contact.name}</p>
              <p className="mt-0.5 text-[11px] font-medium text-coral/90">{contact.statusLabel}</p>
            </div>
            <span className="text-[11px] text-mute">{contact.timestamp}</span>
          </div>
          <p className="mt-3 text-[13px] leading-5 text-[#5c564e]">
            {contact.lastMessageFrom === 'you' ? (
              <span className="text-mute">You: </span>
            ) : null}
            “{contact.lastMessage}”
          </p>
        </div>

        <AnimatePresence initial={false}>
          {composing ? (
            <motion.form
              key="composer"
              className="border-t border-[#ece5dc] px-3 py-3"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              onSubmit={(e) => {
                e.preventDefault()
                if (!draft.trim()) return
                onSend(draft.trim())
                setDraft('')
              }}
            >
              <textarea
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Reply to ${contact.firstName}…`}
                rows={3}
                className="w-full resize-none rounded-lg border border-[#ece5dc] bg-white/80 px-3 py-2.5 text-[13px] text-ink outline-none placeholder:text-[#b0a89e] focus:border-[#d7cfc4]"
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-semibold text-white"
                >
                  Send
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="actions"
              className="flex gap-1.5 border-t border-[#ece5dc] px-3 py-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <CardButton onClick={onReply} primary>
                Reply
              </CardButton>
              <CardButton onClick={onRemind}>Remind me</CardButton>
              <CardButton onClick={onResolve}>Mark resolved</CardButton>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

function CardButton({
  children,
  onClick,
  primary,
}: {
  children: string
  onClick: () => void
  primary?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        primary
          ? 'rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-semibold text-white'
          : 'rounded-full bg-[#f3eee7] px-3 py-1.5 text-[11.5px] font-medium text-[#5c564e] hover:bg-[#ece6dc]'
      }
    >
      {children}
    </button>
  )
}
