import { motion } from 'framer-motion'
import { USER } from '../data'

type TopNavProps = {
  query: string
  onQuery: (value: string) => void
  loopsOpen: boolean
  loopCount: number
  onToggleLoops: () => void
  onNewMessage: () => void
}

export function TopNav({
  query,
  onQuery,
  loopsOpen,
  loopCount,
  onToggleLoops,
  onNewMessage,
}: TopNavProps) {
  return (
    <header className="relative z-50 flex h-16 shrink-0 items-center gap-6 px-6">
      <h1 className="font-display text-[26px] font-medium italic tracking-[-0.04em] text-ink">
        Orbit
      </h1>

      <div className="relative w-full max-w-[420px]">
        <SearchIcon />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search people, messages, or topics"
          className="h-10 w-full rounded-full border border-[#e7e0d6] bg-white/70 pl-10 pr-4 text-[13.5px] text-ink outline-none placeholder:text-[#b3aaa0] shadow-[0_1px_0_rgba(255,255,255,0.8)] focus:border-[#d9d0c5] focus:bg-white/90"
        />
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        <motion.button
          type="button"
          onClick={onToggleLoops}
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-medium ${
            loopsOpen
              ? 'border-ink bg-ink text-white'
              : 'border-[#e7e0d6] bg-white/70 text-[#5c564e]'
          }`}
          whileTap={{ scale: 0.97 }}
        >
          Open Loops
          <span
            className={`flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
              loopsOpen ? 'bg-white/20 text-white' : 'bg-coral text-white'
            }`}
          >
            {loopCount}
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={onNewMessage}
          aria-label="New message"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e0d6] bg-white/70 text-ink"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <PlusIcon />
        </motion.button>

        <img
          src={USER.photo}
          alt="You"
          className="h-9 w-9 rounded-full object-cover ring-1 ring-white"
        />
      </div>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg
      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#b3aaa0]"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16 16.5L20 20.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
