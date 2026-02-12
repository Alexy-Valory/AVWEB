import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import SectionLabel from './SectionLabel'
import { HiOutlineX } from 'react-icons/hi'

const painPoints = [
  {
    title: 'Des programmes génériques qui ne marchent pas',
    description: "Tu suis des plans d'entraînement trouvés en ligne, mais tes résultats stagnent. Rien n'est adapté à ton niveau ni à tes objectifs.",
  },
  {
    title: 'Trop d\'infos contradictoires',
    description: "Un article dit une chose, un autre dit le contraire. Tu perds du temps à trier le vrai du faux au lieu de t'entraîner.",
  },
  {
    title: 'Des blessures qui freinent ta progression',
    description: "À force de mal doser l'intensité ou de négliger la récup, tu enchaînes les pépins physiques qui te font régresser.",
  },
  {
    title: 'Zéro structure, zéro régularité',
    description: "Sans plan clair, tu improvises tes séances. Tu t'entraînes quand tu peux, sans vision d'ensemble et sans vraie progression.",
  },
]

export default function Problem() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Diagonal background accent */}
      <div className="absolute inset-0 bg-dark-800/50 diagonal-clip" />
      <div className="absolute inset-0 geometric-grid opacity-50" />

      <div ref={ref} className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <SectionLabel>Le problème</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Tu t&apos;entraînes dur,
            <br />
            <span className="text-white/40">mais tu tournes en rond.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Si tu te reconnais dans ces situations, tu n&apos;es pas seul. La majorité des pratiquants passent par là.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-5"
        >
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-7 md:p-8 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mt-0.5">
                  <HiOutlineX className="text-red-400 text-lg" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">{point.title}</h3>
                  <p className="text-white/40 leading-relaxed text-[15px]">{point.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
