import { AnimatePresence, motion } from 'framer-motion'
import { SEARCH_SNIPPETS } from '../data'
import type { Contact } from '../types'

type SearchOverlayProps = {
  query: string
  contacts: Contact[]
}

export function SearchOverlay({ query, contacts }: SearchOverlayProps) {
  const q = query.trim().toLowerCase()
  if (!q) return null

  const snippets = contacts.flatMap((contact) => {
    const hits = (SEARCH_SNIPPETS[contact.id] ?? []).filter((s) =>
      q.includes(s.query) || s.query.includes(q) || contact.topics.some((t) => t.includes(q)),
    )
    if (!hits.length && contact.topics.some((t) => t.includes(q))) {
      return [{ contact, snippet: contact.lastMessage }]
    }
    return hits.map((h) => ({ contact, snippet: h.snippet }))
  })

  const unique = snippets.filter(
    (item, i, arr) => arr.findIndex((x) => x.contact.id === item.contact.id) === i,
  )

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <AnimatePresence>
        {unique.map(({ contact, snippet }) => (
          <div
            key={contact.id}
            className="absolute max-w-[190px] -translate-x-1/2"
            style={{
              left: `${contact.position.x}%`,
              top: `calc(${contact.position.y}% + ${contact.size / 2 + 22}px)`,
            }}
          >
            <motion.div
              className="rounded-lg border border-white/80 bg-white/78 px-3 py-2 shadow-[0_10px_30px_rgba(70,50,30,0.1)] backdrop-blur-md"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <p className="text-[11px] font-semibold text-ink">{contact.firstName}</p>
              <p className="mt-0.5 text-[12px] leading-4 text-[#5c564e]">“{snippet}”</p>
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
