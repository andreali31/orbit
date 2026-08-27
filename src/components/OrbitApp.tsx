import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTACTS, LOOP_ITEMS } from '../data'
import type { Contact, LoopItem, StatusFilter } from '../types'
import { TopNav } from './TopNav'
import { OrbitCanvas } from './OrbitCanvas'
import { OpenLoopsPanel } from './OpenLoopsPanel'
import { StatusPill } from './StatusPill'

export function OrbitApp() {
  const [contacts, setContacts] = useState<Contact[]>(CONTACTS)
  const [loops, setLoops] = useState<LoopItem[]>(LOOP_ITEMS)
  const [query, setQuery] = useState('')
  const [loopsOpen, setLoopsOpen] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [composingId, setComposingId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(null)
  const [toast, setToast] = useState<string | null>(null)
  const hoverTimer = useRef<number | null>(null)
  const composingRef = useRef<string | null>(null)

  useEffect(() => {
    composingRef.current = composingId
  }, [composingId])

  const dimmedIds = useMemo(() => {
    const q = query.trim().toLowerCase()
    const dim = new Set<string>()
    contacts.forEach((c) => {
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q) ||
        c.topics.some((t) => t.includes(q) || q.includes(t))
      const matchesFilter =
        !statusFilter ||
        (statusFilter === 'waitingYou' && c.state === 'waitingYou') ||
        (statusFilter === 'unread' && c.unread > 0) ||
        (statusFilter === 'followUps' &&
          (c.state === 'waitingThem' || c.statusLabel === 'Promised'))
      if (!matchesSearch || !matchesFilter) dim.add(c.id)
    })
    return dim
  }, [contacts, query, statusFilter])

  const waitingYou = contacts.filter((c) => c.state === 'waitingYou').length
  const followUps = contacts.filter(
    (c) => c.state === 'waitingThem' || c.statusLabel === 'Promised',
  ).length
  const unread = contacts.reduce((sum, c) => sum + c.unread, 0)

  function flash(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(null), 1800)
  }

  function handleHover(id: string | null) {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current)
    if (id) {
      if (composingRef.current && composingRef.current !== id) return
      setHoveredId(id)
      return
    }
    hoverTimer.current = window.setTimeout(() => {
      if (!composingRef.current) setHoveredId(null)
    }, 140)
  }

  function updateContact(id: string, patch: Partial<Contact>) {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  function resolveContact(id: string) {
    updateContact(id, { state: 'resolved', unread: 0, statusLabel: 'Resolved' })
    setLoops((prev) => prev.filter((item) => item.contactId !== id))
    setComposingId(null)
    flash('Marked resolved')
  }

  function replyTo(id: string) {
    setLoopsOpen(false)
    setHoveredId(id)
    setComposingId(id)
  }

  function sendMessage(id: string, text: string) {
    updateContact(id, {
      lastMessage: text,
      lastMessageFrom: 'you',
      timestamp: 'Just now',
      state: 'waitingThem',
      unread: 0,
      statusLabel: 'Waiting on them',
    })
    setLoops((prev) => {
      const rest = prev.filter((item) => item.contactId !== id)
      return [
        ...rest,
        {
          contactId: id,
          section: 'waitingThem',
          preview: text,
          time: 'Just now',
          action: 'Nudge',
        },
      ]
    })
    setComposingId(null)
    flash('Sent')
  }

  return (
    <div className="relative flex h-full min-h-screen flex-col overflow-hidden bg-paper text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#fffdf8_0%,#f5f1eb_58%,#efe8de_100%)]" />
      <div className="orbit-grain pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply" />

      <TopNav
        query={query}
        onQuery={(value) => {
          setQuery(value)
          setStatusFilter(null)
        }}
        loopsOpen={loopsOpen}
        loopCount={loops.length}
        onToggleLoops={() => setLoopsOpen((v) => !v)}
        onNewMessage={() => flash('New message')}
      />

      <OrbitCanvas
        contacts={contacts}
        query={query}
        dimmedIds={dimmedIds}
        hoveredId={hoveredId}
        composingId={composingId}
        onHover={handleHover}
        onSelect={(id) => handleHover(id)}
        onReply={replyTo}
        onRemind={() => flash('Reminder set')}
        onResolve={resolveContact}
        onSend={sendMessage}
      />

      <StatusPill
        waitingYou={waitingYou}
        followUps={followUps}
        unread={unread}
        active={statusFilter}
        onSelect={setStatusFilter}
      />

      <OpenLoopsPanel
        open={loopsOpen}
        items={loops}
        contacts={contacts}
        onClose={() => setLoopsOpen(false)}
        onReply={replyTo}
        onResolve={resolveContact}
        onAction={(_, action) => flash(`${action} sent`)}
        onLocate={(id) => {
          setLoopsOpen(false)
          setHoveredId(id)
        }}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-white shadow-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
