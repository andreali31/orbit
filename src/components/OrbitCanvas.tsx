import { AnimatePresence, motion } from 'framer-motion'
import type { Contact } from '../types'
import { USER } from '../data'
import { OrbitRing } from './OrbitRing'
import { ContactNode } from './ContactNode'
import { ContactHoverCard } from './ContactHoverCard'
import { GroupCluster } from './GroupCluster'
import { SearchOverlay } from './SearchOverlay'

type OrbitCanvasProps = {
  contacts: Contact[]
  query: string
  dimmedIds: Set<string>
  hoveredId: string | null
  composingId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  onReply: (id: string) => void
  onRemind: (id: string) => void
  onResolve: (id: string) => void
  onSend: (id: string, text: string) => void
}

export function OrbitCanvas({
  contacts,
  query,
  dimmedIds,
  hoveredId,
  composingId,
  onHover,
  onSelect,
  onReply,
  onRemind,
  onResolve,
  onSend,
}: OrbitCanvasProps) {
  const hovered = contacts.find((c) => c.id === hoveredId) ?? null
  const clusterDimmed = CLUSTER_DIM(contacts, dimmedIds)

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <div className="absolute left-1/2 top-[48%] h-[min(88vmin,920px)] w-[min(88vmin,920px)] -translate-x-1/2 -translate-y-1/2">
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0)_57%)]" />
        <OrbitRing size={32} delay={0.05} />
        <OrbitRing size={58} delay={0.12} />
        <OrbitRing size={84} delay={0.18} />
        <OrbitLabels />

        <GroupCluster dimmed={clusterDimmed} />

        <UserNode />

        {contacts.map((contact) => (
          <ContactNode
            key={contact.id}
            contact={contact}
            dimmed={dimmedIds.has(contact.id)}
            highlighted={hoveredId === contact.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}

        <SearchOverlay query={query} contacts={contacts.filter((c) => !dimmedIds.has(c.id))} />

        <AnimatePresence>
          {hovered && (
            <ContactHoverCard
              key={hovered.id}
              contact={hovered}
              composing={composingId === hovered.id}
              onCloseHover={() => onHover(null)}
              onKeepHover={() => onHover(hovered.id)}
              onReply={() => onReply(hovered.id)}
              onRemind={() => onRemind(hovered.id)}
              onResolve={() => onResolve(hovered.id)}
              onSend={(text) => onSend(hovered.id, text)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function OrbitLabels() {
  const labels = [
    { text: 'Needs attention', x: 51, y: 32 },
    { text: 'Recent', x: 63, y: 19 },
    { text: 'Dormant', x: 83, y: 16 },
  ]

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]">
      {labels.map((label, index) => (
        <span
          key={label.text}
          className="absolute -translate-x-1/2"
          style={{ left: `${label.x}%`, top: `${label.y}%` }}
        >
          <motion.span
            className="block rounded-full border border-white/60 bg-white/36 px-2.5 py-1 text-[10px] font-medium uppercase text-mute/70 backdrop-blur-sm"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.08, duration: 0.5 }}
          >
            {label.text}
          </motion.span>
        </span>
      ))}
    </div>
  )
}

function CLUSTER_DIM(contacts: Contact[], dimmedIds: Set<string>) {
  const members = contacts.filter((c) => c.cluster === 'founders')
  return members.length > 0 && members.every((m) => dimmedIds.has(m.id))
}

function UserNode() {
  return (
    <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 }}
      >
        <div className="relative">
          <span className="absolute -inset-3 rounded-full bg-[#f0e6d8]/80 blur-md" />
          <span className="absolute -inset-1.5 rounded-full bg-white/50" />
          <img
            src={USER.photo}
            alt="You"
            className="relative h-[68px] w-[68px] rounded-full object-cover shadow-[0_10px_28px_rgba(70,50,30,0.18)] ring-[3px] ring-white"
          />
        </div>
        <span className="mt-2 text-[13px] font-semibold tracking-[-0.02em] text-ink">You</span>
      </motion.div>
    </div>
  )
}
