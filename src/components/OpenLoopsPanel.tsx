import { AnimatePresence, motion } from 'framer-motion'
import type { Contact, LoopItem } from '../types'

type OpenLoopsPanelProps = {
  open: boolean
  items: LoopItem[]
  contacts: Contact[]
  onClose: () => void
  onReply: (id: string) => void
  onResolve: (id: string) => void
  onAction: (id: string, action: string) => void
  onLocate: (id: string) => void
}

const SECTIONS: { id: LoopItem['section']; label: string }[] = [
  { id: 'waitingYou', label: 'Waiting on you' },
  { id: 'waitingThem', label: 'Waiting on them' },
  { id: 'promised', label: 'Promised' },
]

export function OpenLoopsPanel({
  open,
  items,
  contacts,
  onClose,
  onReply,
  onResolve,
  onAction,
  onLocate,
}: OpenLoopsPanelProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close panel"
            className="absolute inset-0 z-40 bg-[#2c2925]/8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="absolute bottom-0 right-0 top-16 z-50 flex w-[380px] flex-col border-l border-[#e7e0d6] bg-[#faf7f3]/92 shadow-[-24px_0_60px_rgba(70,50,30,0.08)] backdrop-blur-xl"
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          >
            <div className="flex items-center justify-between px-6 pb-2 pt-5">
              <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">Open Loops</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-2 py-1 text-[12px] text-mute hover:bg-white/70"
              >
                Close
              </button>
            </div>
            <div className="flex-1 space-y-7 overflow-y-auto px-5 pb-8 pt-2">
              {SECTIONS.map((section) => {
                const rows = items.filter((item) => item.section === section.id)
                if (!rows.length) return null
                return (
                  <section key={section.id}>
                    <h3 className="mb-3 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                      {section.label}
                    </h3>
                    <div className="space-y-2">
                      {rows.map((item) => {
                        const contact = contacts.find((c) => c.id === item.contactId)
                        if (!contact) return null
                        return (
                          <div
                            key={item.contactId}
                            className="rounded-lg border border-[#ece5dc] bg-white/70 p-3.5 shadow-[0_1px_0_rgba(255,255,255,0.75)] transition-colors hover:bg-white/86"
                          >
                            <div className="flex gap-3">
                              {contact.photo ? (
                                <img
                                  src={contact.photo}
                                  alt=""
                                  className="h-10 w-10 rounded-full object-cover"
                                />
                              ) : (
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#efe8de] text-[12px] font-semibold text-[#6d655c] ring-1 ring-white/80">
                                  {contact.initials}
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-[13.5px] font-semibold text-ink">
                                    {contact.firstName}
                                  </p>
                                  <span className="text-[11px] text-mute">{item.time}</span>
                                </div>
                                <p className="mt-0.5 truncate text-[12.5px] text-[#5c564e]">
                                  {section.id !== 'waitingYou' ? 'You: ' : ''}
                                  {item.preview}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  item.action === 'Reply'
                                    ? onReply(contact.id)
                                    : onAction(contact.id, item.action)
                                }
                                className="rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-semibold text-white"
                              >
                                {item.action}
                              </button>
                              <button
                                type="button"
                                onClick={() => onLocate(contact.id)}
                                className="rounded-full bg-[#f3eee7] px-3 py-1.5 text-[11.5px] font-medium text-[#5c564e]"
                              >
                                Show in orbit
                              </button>
                              <button
                                type="button"
                                onClick={() => onResolve(contact.id)}
                                className="rounded-full bg-[#f3eee7] px-3 py-1.5 text-[11.5px] font-medium text-[#5c564e]"
                              >
                                Mark resolved
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
