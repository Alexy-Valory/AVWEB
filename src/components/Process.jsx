import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import SectionLabel from './SectionLabel'
import { HiOutlineDownload, HiOutlineBookOpen, HiOutlineTrendingUp } from 'react-icons/hi'

const steps = [
  {
    number: '01',
    icon: HiOutlineDownload,
    title: 'Télécharge le guide',
    description: "Récupère ton guide gratuit et découvre les bases d'un entraînement structuré pour l'Hyrox, le CrossFit ou la course.",
    accent: 'primary',
  },
  {
    number: '02',
    icon: HiOutlineBookOpen,
    title: 'Suis le programme',
    description: "Applique les principes et les programmes semaine après semaine. Chaque session a un objectif clair.",
    accent: 'accent',
  },
  {
    number: '03',
    icon: HiOutlineTrendingUp,
    title: 'Mesure tes progrès',
    description: "Utilise les benchmarks inclus pour tracker ta progression. Les résultats parlent d'eux-mêmes.",
    accent: 'primary',
  },
]

export default function Process() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="process" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-800/30 diagonal-clip-top" />
      <div className="absolute inset-0 geometric-grid opacity-30" />

      <div ref={ref} className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16 md:mb-20"
        >
          <SectionLabel>Comment ça marche</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Trois étapes,
            <br />
            <span className="text-white/40">zéro prise de tête.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative group"
            >
              {/* Connecting line between steps */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px bg-gradient-to-r from-white/10 to-transparent" />
              )}

              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 text-center hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 h-full">
                <span className="font-display text-5xl md:text-6xl font-bold text-white/[0.04] block mb-4">{step.number}</span>
                <div className={`w-14 h-14 rounded-2xl ${step.accent === 'primary' ? 'bg-primary-500/10' : 'bg-accent-500/10'} flex items-center justify-center mx-auto mb-6`}>
                  <step.icon className={`text-2xl ${step.accent === 'primary' ? 'text-primary-400' : 'text-accent-400'}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-white/40 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
