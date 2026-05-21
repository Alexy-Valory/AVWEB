import { motion } from 'framer-motion'
import { HiDownload, HiArrowDown } from 'react-icons/hi'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function HyroxHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 geometric-grid" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-accent-500/6 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px]" />

      {/* Diagonal lines deco */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[900px] h-[900px] border border-accent-400/[0.04] rotate-12 rounded-3xl" />
        <div className="absolute top-1/4 right-1/6 w-1 h-32 bg-gradient-to-b from-accent-400/0 via-accent-400/30 to-accent-400/0" />
        <div className="absolute bottom-1/4 left-1/5 w-1 h-24 bg-gradient-to-b from-primary-400/0 via-primary-400/20 to-primary-400/0" />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-1/3 right-1/4 floating hidden lg:block">
        <div className="w-3 h-3 bg-accent-400/40 rotate-45" />
      </div>
      <div className="absolute bottom-1/3 left-1/6 floating-slow hidden lg:block">
        <div className="w-4 h-4 border border-white/20 rotate-12 rounded-sm" />
      </div>

      <div className="relative max-w-7xl mx-auto section-padding pt-28 pb-20 md:pt-40 md:pb-28 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="mb-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-accent-400 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-accent-400 rounded-full animate-pulse" />
              Hyrox · Running · Force
            </span>
            <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-medium text-white/50">
              Le site vient de naître — rejoins l'aventure
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
          >
            Deviens la meilleure<br />
            version de toi-même<br />
            <span className="relative">
              <span className="text-accent-400">en compétition.</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -bottom-2 left-0 right-0 h-[3px] bg-accent-400/30 origin-left"
              />
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mb-10"
          >
            Programmes d'entraînement Hyrox, générateur de WOD, calendrier des compétitions France & Monde —
            tout ce qu'il faut pour passer la ligne d'arrivée plus vite, et en souffrir moins.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a
              href="#programme"
              className="group inline-flex items-center justify-center gap-2.5 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent-500/30 text-base"
            >
              <HiDownload className="text-lg" />
              Récupérer le programme gratuit
            </a>
            <a
              href="#wod"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-medium px-7 py-4 rounded-xl transition-all duration-200 text-base"
            >
              Générer un WOD
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-8 md:gap-12 mt-16 pt-8 border-t border-white/5"
          >
            {[
              { value: '8', label: 'Stations Hyrox' },
              { value: '8km', label: 'De running total' },
              { value: '100%', label: 'Gratuit pour démarrer' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-accent-400">{stat.value}</div>
                <div className="text-sm text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white/20"
        >
          <HiArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
