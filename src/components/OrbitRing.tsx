import { motion } from 'framer-motion'

type OrbitRingProps = {
  size: number
  delay?: number
}

export function OrbitRing({ size, delay = 0 }: OrbitRingProps) {
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[#d9d1c6]/70"
      style={{
        width: `${size}%`,
        height: `${size}%`,
        boxShadow: 'inset 0 0 40px rgba(255,255,255,0.35)',
      }}
      initial={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
      animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
      transition={{ type: 'spring', stiffness: 80, damping: 18, delay }}
    />
  )
}
