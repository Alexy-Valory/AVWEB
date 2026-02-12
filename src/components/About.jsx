import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer, slideInRight } from '../hooks/useScrollAnimation'
import SectionLabel from './SectionLabel'
import { HiOutlineBadgeCheck } from 'react-icons/hi'

const credentials = [
  'Compétiteur Hyrox & CrossFit',
  'Coach certifié',
  '+5 ans d\'expérience terrain',
  'Auteur de guides téléchargés par des milliers de sportifs',
]

export default function About() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-800/40 diagonal-clip" />
      <div className="absolute inset-0 geometric-grid opacity-30" />

      <div ref={ref} className="relative max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Image placeholder / visual */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.div
              variants={fadeUp}
              className="relative"
            >
              <div className="aspect-[4/5] bg-white/[0.03] border border-white/5 rounded-3xl overflow-hidden relative">
                {/* Abstract athlete silhouette representation */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 mx-auto mb-6 flex items-center justify-center">
                      <span className="font-display text-4xl md:text-5xl font-bold gradient-text">AV</span>
                    </div>
                    <p className="text-white/20 text-sm font-medium uppercase tracking-widest">Alexy Valory</p>
                  </div>
                </div>

                {/* Geometric overlays */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary-500/10 rotate-12 rounded-xl" />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-accent-500/10 -rotate-6 rounded-xl" />
              </div>

              {/* Floating badge */}
              <motion.div
                variants={slideInRight}
                className="absolute -right-4 top-8 md:-right-6 bg-dark-700 border border-white/10 rounded-2xl px-5 py-3 shadow-xl"
              >
                <div className="text-xs text-white/40 mb-0.5">Expérience</div>
                <div className="font-display text-xl font-bold text-white">+5 ans</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <SectionLabel>À propos</SectionLabel>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Un sportif qui écrit
              <br />
              <span className="text-white/40">pour des sportifs.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/50 text-lg leading-relaxed mb-6"
            >
              Alexy Valory est un passionné de sports d&apos;endurance et de fitness fonctionnel. Compétiteur Hyrox et CrossFit, il partage ses connaissances à travers des guides pratiques et un blog alimenté par des années d&apos;expérience sur le terrain.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-white/50 text-lg leading-relaxed mb-10"
            >
              Son objectif : démocratiser l&apos;accès à des programmes de qualité et aider chaque pratiquant — du débutant au compétiteur — à s&apos;entraîner de manière structurée et efficace.
            </motion.p>

            <motion.div variants={fadeUp} className="space-y-3">
              {credentials.map((cred, i) => (
                <div key={i} className="flex items-center gap-3">
                  <HiOutlineBadgeCheck className="text-primary-400 text-lg shrink-0" />
                  <span className="text-white/60 text-[15px]">{cred}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
