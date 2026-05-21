import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'

const competitionsFrance = [
  { date: '2025-09-27', ville: 'Paris', lieu: 'Paris La Défense Arena', statut: 'à venir' },
  { date: '2025-10-18', ville: 'Lyon', lieu: 'Halle Tony Garnier', statut: 'à venir' },
  { date: '2025-11-08', ville: 'Bordeaux', lieu: 'Arkéa Arena', statut: 'à venir' },
  { date: '2025-11-22', ville: 'Strasbourg', lieu: 'Zénith de Strasbourg', statut: 'à venir' },
  { date: '2025-12-06', ville: 'Marseille', lieu: 'Palais des Sports', statut: 'à venir' },
  { date: '2026-01-10', ville: 'Nantes', lieu: 'Zénith de Nantes', statut: 'à venir' },
  { date: '2026-01-24', ville: 'Paris', lieu: 'Paris La Défense Arena', statut: 'à venir' },
  { date: '2026-02-14', ville: 'Lille', lieu: 'Stade Pierre Mauroy', statut: 'à venir' },
  { date: '2026-03-07', ville: 'Montpellier', lieu: 'Sud de France Arena', statut: 'à venir' },
  { date: '2026-03-28', ville: 'Toulouse', lieu: 'Palais des Sports', statut: 'à venir' },
]

const competitionsMonde = [
  { date: '2025-09-13', ville: 'Londres', pays: '🇬🇧', lieu: 'ExCeL London' },
  { date: '2025-10-04', ville: 'Amsterdam', pays: '🇳🇱', lieu: 'RAI Amsterdam' },
  { date: '2025-10-25', ville: 'Berlin', pays: '🇩🇪', lieu: 'Messe Berlin' },
  { date: '2025-11-15', ville: 'Dubai', pays: '🇦🇪', lieu: 'Dubai World Trade Centre' },
  { date: '2025-11-29', ville: 'Chicago', pays: '🇺🇸', lieu: 'McCormick Place' },
  { date: '2025-12-13', ville: 'Miami', pays: '🇺🇸', lieu: 'Mana Wynwood' },
  { date: '2026-01-17', ville: 'Melbourne', pays: '🇦🇺', lieu: 'Melbourne Convention Centre' },
  { date: '2026-02-07', ville: 'Hambourg', pays: '🇩🇪', lieu: 'Barclays Arena' },
  { date: '2026-03-14', ville: 'Madrid', pays: '🇪🇸', lieu: 'WiZink Center' },
  { date: '2026-04-25', ville: 'Las Vegas (World Champ.)', pays: '🇺🇸', lieu: 'T-Mobile Arena', isChamp: true },
]

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

function getMonthsUntil(dateStr) {
  const now = new Date()
  const d = new Date(dateStr)
  const diff = Math.round((d - now) / (1000 * 60 * 60 * 24 * 30))
  if (diff < 0) return null
  if (diff === 0) return 'Ce mois-ci'
  if (diff === 1) return 'Dans 1 mois'
  return `Dans ${diff} mois`
}

export default function Competitions() {
  const [tab, setTab] = useState('france')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const list = tab === 'france' ? competitionsFrance : competitionsMonde

  return (
    <section id="competitions" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 geometric-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">
            Calendrier
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            Toutes les compétitions <span className="gradient-text">2025–2026</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            France et monde réunis. Note ta date, inscris-toi, entraîne-toi.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex gap-3 justify-center mb-10"
        >
          {[
            { id: 'france', label: '🇫🇷 France' },
            { id: 'monde', label: '🌍 Monde' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === t.id
                  ? 'bg-white text-dark-900 shadow-lg'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </motion.div>

        {/* Competition list */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto"
        >
          {list.map((comp, i) => {
            const countdown = getMonthsUntil(comp.date)
            return (
              <motion.div
                key={`${comp.date}-${comp.ville}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`group flex items-center gap-4 bg-white/[0.02] hover:bg-white/[0.05] border border-white/8 hover:border-white/15 rounded-xl px-5 py-4 transition-all duration-200 ${
                  comp.isChamp ? 'border-accent-400/30 bg-accent-400/4' : ''
                }`}
              >
                {/* Date */}
                <div className="text-center shrink-0 w-14">
                  <div className="font-display font-bold text-white text-base leading-none">
                    {new Date(comp.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }).split(' ')[0]}
                  </div>
                  <div className="text-white/30 text-xs">
                    {new Date(comp.date).toLocaleDateString('fr-FR', { month: 'short' })}
                  </div>
                  <div className="text-white/20 text-xs">
                    {new Date(comp.date).getFullYear()}
                  </div>
                </div>

                {/* Divider */}
                <div className="w-px h-10 bg-white/8 shrink-0" />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {tab === 'monde' && <span className="text-base">{comp.pays}</span>}
                    <span className="font-semibold text-white text-sm truncate">
                      {comp.ville}
                      {comp.isChamp && (
                        <span className="ml-2 text-xs bg-accent-500/20 text-accent-400 border border-accent-500/20 rounded-full px-2 py-0.5">
                          World Champ.
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="text-white/30 text-xs truncate mt-0.5">{comp.lieu}</div>
                </div>

                {/* Countdown */}
                {countdown && (
                  <div className="text-xs text-white/25 shrink-0 text-right">
                    {countdown}
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-white/20 text-xs mt-8"
        >
          Calendrier indicatif basé sur les saisons précédentes. Vérifie les dates officielles sur hyrox.com
        </motion.p>
      </div>
    </section>
  )
}
