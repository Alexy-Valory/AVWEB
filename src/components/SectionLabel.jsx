import { motion } from 'framer-motion'
import { fadeUp } from '../hooks/useScrollAnimation'

export default function SectionLabel({ children }) {
  return (
    <motion.span
      variants={fadeUp}
      className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary-400 mb-4"
    >
      {children}
    </motion.span>
  )
}
