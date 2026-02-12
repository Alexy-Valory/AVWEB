import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer, slideInLeft, slideInRight } from '../hooks/useScrollAnimation'
import SectionLabel from './SectionLabel'
import { HiOutlineCheck, HiOutlineLightningBolt, HiOutlineChartBar, HiOutlineHeart } from 'react-icons/hi'

const benefits = [
  {
    icon: HiOutlineLightningBolt,
    title: 'Programmes structurés',
    description: 'Des plans semaine par semaine, adaptés à ton sport et à ton niveau, pour ne plus improviser.',
  },
  {
    icon: HiOutlineChartBar,
    title: 'Progression mesurable',
    description: 'Des benchmarks clairs et des objectifs à chaque étape pour voir tes progrès concrets.',
  },
  {
    icon: HiOutlineHeart,
    title: 'Récupération optimisée',
    description: "Mobilité, nutrition, sommeil — tout ce qui t'aide à performer sans te blesser.",
  },
  {
    icon: HiOutlineCheck,
    title: 'Contenu vérifié',
    description: 'Des conseils basés sur la science et testés en compétition, pas sur des tendances TikTok.',
  },
]

export default function Solution() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="solution" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left side: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <SectionLabel>La solution</SectionLabel>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Un système complet
              <br />
              <span className="gradient-text">pour vraiment progresser.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/50 text-lg leading-relaxed mb-10"
            >
              Alexy Valory, c&apos;est ton raccourci vers des performances réelles. Des programmes clairs, des conseils actionnables et une communauté qui te tire vers le haut.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              {['Hyrox', 'CrossFit', 'Running', 'Nutrition', 'Récupération'].map((tag) => (
                <span
                  key={tag}
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/60 font-medium"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side: Benefits grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid sm:grid-cols-2 gap-5"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.05] hover:border-primary-500/20 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                  <benefit.icon className="text-primary-400 text-xl" />
                </div>
                <h3 className="font-display text-base font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
