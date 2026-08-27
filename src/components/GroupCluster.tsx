import { AnimatePresence, motion } from 'framer-motion'
import { CONTACTS, CLUSTER } from '../data'

type GroupClusterProps = {
  dimmed: boolean
}

export function GroupCluster({ dimmed }: GroupClusterProps) {
  const members = CONTACTS.filter((c) => c.cluster === CLUSTER.id)
  const xs = members.map((m) => m.position.x)
  const ys = members.map((m) => m.position.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const maxY = Math.max(...ys)
  const labelX = (minX + maxX) / 2
  const labelY = maxY + 7.5

  const pairs: [number, number][] = []
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      const dx = members[i].position.x - members[j].position.x
      const dy = members[i].position.y - members[j].position.y
      if (Math.hypot(dx, dy) < 16) pairs.push([i, j])
    }
  }

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      animate={{ opacity: dimmed ? 0.12 : 1 }}
      transition={{ duration: 0.45 }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {pairs.map(([a, b]) => (
          <line
            key={`${members[a].id}-${members[b].id}`}
            x1={members[a].position.x}
            y1={members[a].position.y}
            x2={members[b].position.x}
            y2={members[b].position.y}
            stroke="#c9bfb3"
            strokeWidth="0.22"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <AnimatePresence>
        <div
          className="absolute -translate-x-1/2 text-center"
          style={{ left: `${labelX}%`, top: `${labelY}%` }}
        >
          <motion.p
            className="whitespace-nowrap rounded-full bg-white/50 px-3 py-1 text-[11px] font-medium tracking-wide text-[#8a8379] backdrop-blur-sm"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 120, damping: 18 }}
          >
            {CLUSTER.label}
          </motion.p>
        </div>
      </AnimatePresence>
    </motion.div>
  )
}
