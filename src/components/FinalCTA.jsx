import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { HiDownload, HiOutlineShieldCheck, HiOutlineClock } from 'react-icons/hi'

export default function FinalCTA() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-900/10 to-dark-900" />
        <div className="absolute inset-0 geometric-grid opacity-30" />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto section-padding text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-accent-400 uppercase tracking-wider">
              100% Gratuit
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Prêt à passer
            <br />
            <span className="gradient-text">au niveau supérieur ?</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-white/50 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Télécharge le guide gratuit et commence à t&apos;entraîner avec un vrai plan. Programme complet, conseils récup et nutrition inclus.
          </motion.p>

          {/* Email form */}
          <motion.div variants={fadeUp} className="max-w-md mx-auto mb-8">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                placeholder="Ton adresse email"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-all text-base"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/25 text-base shrink-0"
              >
                <HiDownload className="text-lg" />
                <span className="hidden sm:inline">Télécharger</span>
                <span className="sm:hidden">Télécharger le guide</span>
              </button>
            </form>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-6 text-white/30 text-sm"
          >
            <span className="flex items-center gap-1.5">
              <HiOutlineShieldCheck className="text-base" />
              Aucun spam
            </span>
            <span className="flex items-center gap-1.5">
              <HiOutlineClock className="text-base" />
              Accès immédiat
            </span>
            <span className="flex items-center gap-1.5">
              <HiDownload className="text-base" />
              PDF téléchargeable
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
