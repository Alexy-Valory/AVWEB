import { motion } from 'framer-motion'
import { HiArrowDown, HiDownload } from 'react-icons/hi'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background geometric elements */}
      <div className="absolute inset-0 geometric-grid" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/5 rounded-full blur-[100px]" />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] border border-white/[0.03] rotate-12 rounded-3xl" />
        <div className="absolute -top-1/3 -right-1/3 w-[900px] h-[900px] border border-white/[0.02] rotate-12 rounded-3xl" />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-1/4 right-1/4 floating hidden lg:block">
        <div className="w-3 h-3 bg-primary-400/30 rotate-45" />
      </div>
      <div className="absolute bottom-1/3 left-1/5 floating-slow hidden lg:block">
        <div className="w-4 h-4 border border-accent-400/30 rotate-12 rounded-sm" />
      </div>
      <div className="absolute top-1/2 right-1/6 floating hidden lg:block" style={{ animationDelay: '2s' }}>
        <div className="w-2 h-2 bg-accent-400/20 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto section-padding pt-28 pb-20 md:pt-36 md:pb-28 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
              <span className="w-1.5 h-1.5 bg-accent-400 rounded-full animate-pulse" />
              Hyrox &middot; CrossFit &middot; Running
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
          >
            Entraîne-toi
            <br />
            <span className="gradient-text">plus intelligemment,</span>
            <br />
            pas plus longtemps.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/50 leading-relaxed max-w-xl mb-10"
          >
            Des guides concrets, des programmes testés sur le terrain et des conseils sans bullshit pour progresser en Hyrox, CrossFit et course à pied.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/25 text-base"
            >
              <HiDownload className="text-lg" />
              Télécharger le guide gratuit
            </a>
            <a
              href="#solution"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-medium px-7 py-4 rounded-xl transition-all duration-200 text-base"
            >
              Découvrir la méthode
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-8 md:gap-12 mt-16 pt-8 border-t border-white/5"
          >
            {[
              { value: '10k+', label: 'Lecteurs mensuels' },
              { value: '50+', label: 'Articles publiés' },
              { value: '4.9/5', label: 'Note du guide' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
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
