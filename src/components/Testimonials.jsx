import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import SectionLabel from './SectionLabel'
import { HiStar } from 'react-icons/hi'

const testimonials = [
  {
    name: 'Thomas R.',
    role: 'Compétiteur Hyrox',
    content: "Grâce aux programmes d'Alexy, j'ai gagné 12 minutes sur mon temps Hyrox en 3 mois. La structure et les conseils de récupération ont tout changé.",
    stars: 5,
  },
  {
    name: 'Julie M.',
    role: 'CrossFitteuse depuis 3 ans',
    content: "J'ai enfin arrêté de me blesser. Les articles sur la mobilité et la periodisation m'ont ouvert les yeux. Je progresse maintenant de manière régulière.",
    stars: 5,
  },
  {
    name: 'Marc D.',
    role: 'Coureur - Semi-marathon',
    content: "Le guide course à pied est une pépite. Clair, concret, applicable immédiatement. J'ai battu mon PR au semi en suivant le programme 12 semaines.",
    stars: 5,
  },
  {
    name: 'Sophie L.',
    role: 'Débutante en Hyrox',
    content: "En tant que débutante, j'avais besoin d'un plan simple. Le contenu d'Alexy m'a permis de finir mon premier Hyrox sans stress et bien préparée.",
    stars: 5,
  },
]

export default function Testimonials() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <SectionLabel>Témoignages</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Ils ont franchi
            <br />
            <span className="gradient-text">un cap.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Des centaines de sportifs utilisent nos guides et programmes pour atteindre leurs objectifs.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-7 md:p-8 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300"
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <HiStar key={j} className="text-accent-400 text-base" />
                ))}
              </div>
              <p className="text-white/70 leading-relaxed mb-6 text-[15px]">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-sm font-bold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
