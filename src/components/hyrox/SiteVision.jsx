import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const comingSoon = [
  {
    icon: '📰',
    title: 'Articles & Guides',
    desc: 'Technique station par station, nutrition race day, gestion du stress avant compet — du contenu actionnable, sans blabla.',
    tag: 'Bientôt',
    color: 'from-blue-500/15 to-blue-500/0',
  },
  {
    icon: '🗓️',
    title: 'Plans sur mesure',
    desc: 'Choisis ton objectif (finisher, sub-60, podium), ta disponibilité et ton niveau. Le programme se génère pour toi.',
    tag: 'En dev',
    color: 'from-purple-500/15 to-purple-500/0',
  },
  {
    icon: '🎙️',
    title: 'Podcast & Interviews',
    desc: 'Des athlètes Hyrox Elite, des coaches, des finishers pour la première fois. Leurs conseils, leurs erreurs, leur process.',
    tag: 'Bientôt',
    color: 'from-green-500/15 to-green-500/0',
  },
  {
    icon: '📊',
    title: 'Analyse de performance',
    desc: 'Rentre ton chrono et compare-toi aux moyennes France par catégorie. Identifie ta station la plus faible.',
    tag: 'En dev',
    color: 'from-orange-500/15 to-orange-500/0',
  },
  {
    icon: '🛒',
    title: 'Reviews matos',
    desc: 'Chaussures, ceinture cardio, sandbag, tapis — on teste le matos et on te dit quoi acheter (et quoi éviter).',
    tag: 'Bientôt',
    color: 'from-cyan-500/15 to-cyan-500/0',
  },
  {
    icon: '🤝',
    title: 'Communauté',
    desc: 'Groupe Discord, challenges mensuels, pairs de training — parce que s\'entraîner seul c\'est bien, mais ensemble c\'est mieux.',
    tag: 'Plus tard',
    color: 'from-pink-500/15 to-pink-500/0',
  },
]

export default function SiteVision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="vision" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 geometric-grid opacity-30" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary-500/4 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-4">
            Vision du site
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            Ce qu'on construit <span className="gradient-text">pour toi</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Le site démarre ici. Mais voilà où on va — un hub complet pour tout athlète
            qui veut progresser en Hyrox, que tu sois débutant ou que tu vises le podium.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {comingSoon.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative bg-gradient-to-br ${item.color} border border-white/8 rounded-2xl p-7 hover:border-white/15 transition-all duration-300 group`}
            >
              <div className="absolute top-4 right-4">
                <span className="text-xs bg-white/5 border border-white/10 text-white/35 rounded-full px-2.5 py-1">
                  {item.tag}
                </span>
              </div>
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-display font-bold text-white text-lg mb-3 group-hover:text-white transition-colors">
                {item.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary-500/10 via-accent-500/10 to-primary-500/10 border border-white/10 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
            Suis l'aventure depuis le début
          </h3>
          <p className="text-white/50 text-base mb-8 max-w-lg mx-auto">
            Le site grandit. Récupère ton programme gratuit maintenant et tu seras notifié en avant-première
            de chaque nouvelle ressource publiée.
          </p>
          <a
            href="#programme"
            className="inline-flex items-center gap-2.5 bg-accent-500 hover:bg-accent-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent-500/25"
          >
            Je veux mon programme gratuit →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
