import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stations = [
  { num: 1, run: '1 km Run', station: 'SkiErg', distance: '1 000 m', icon: '⛷️', color: 'from-blue-500/20 to-blue-500/5' },
  { num: 2, run: '1 km Run', station: 'Sled Push', distance: '50 m', icon: '🛷', color: 'from-orange-500/20 to-orange-500/5' },
  { num: 3, run: '1 km Run', station: 'Sled Pull', distance: '50 m', icon: '💪', color: 'from-red-500/20 to-red-500/5' },
  { num: 4, run: '1 km Run', station: 'Burpee Broad Jumps', distance: '80 m', icon: '🔥', color: 'from-yellow-500/20 to-yellow-500/5' },
  { num: 5, run: '1 km Run', station: 'Rowing', distance: '1 000 m', icon: '🚣', color: 'from-cyan-500/20 to-cyan-500/5' },
  { num: 6, run: '1 km Run', station: 'Farmers Carry', distance: '200 m', icon: '🏋️', color: 'from-green-500/20 to-green-500/5' },
  { num: 7, run: '1 km Run', station: 'Sandbag Lunges', distance: '100 m', icon: '🎒', color: 'from-purple-500/20 to-purple-500/5' },
  { num: 8, run: '1 km Run', station: 'Wall Balls', distance: '75–100 reps', icon: '🏀', color: 'from-pink-500/20 to-pink-500/5' },
]

const categories = [
  { label: 'Open (Mixte)', detail: 'Débutants & intermédiaires, poids légers' },
  { label: 'Pro (Mixte)', detail: 'Confirmés, poids compétition' },
  { label: 'Relais 2', detail: '2 personnes se relaient sur chaque portion' },
  { label: 'Doubles', detail: '2 personnes font chaque portion ensemble' },
]

export default function HyroxFormat() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="format" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 geometric-grid opacity-40" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-accent-400 uppercase tracking-wider mb-4">
            Le Format
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            C'est quoi <span className="text-accent-400">Hyrox</span> ?
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Une course de fitness standardisée : 8 km de running intercalés avec 8 stations fonctionnelles.
            Toujours le même format, partout dans le monde. C'est simple, brutal, et addictif.
          </p>
        </motion.div>

        {/* Race flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stations.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative"
            >
              {/* Run segment */}
              <div className="bg-white/[0.03] border border-white/5 rounded-t-xl px-4 py-3 flex items-center gap-3">
                <span className="text-white/30 text-xs font-mono">RUN {s.num}</span>
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/50 text-xs font-semibold">1 km</span>
              </div>
              {/* Station */}
              <div className={`bg-gradient-to-br ${s.color} border border-white/8 rounded-b-xl p-4`}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="font-display font-bold text-white text-sm mb-1">{s.station}</div>
                <div className="text-white/40 text-xs">{s.distance}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-white/20 font-mono text-xs">STATION {s.num}</span>
                  <span className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/30 font-mono">
                    {s.num}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Categories + totals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-white/[0.02] border border-white/8 rounded-2xl p-8"
          >
            <h3 className="font-display font-bold text-xl mb-6 text-white">Les chiffres clés</h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { val: '8 km', lbl: 'Distance running' },
                { val: '8', lbl: 'Stations fonctionnelles' },
                { val: '~60–90 min', lbl: 'Temps moyen amateur' },
                { val: 'Mondial', lbl: 'Circuit standardisé' },
              ].map((item) => (
                <div key={item.lbl} className="border-l-2 border-accent-400/40 pl-4">
                  <div className="font-display text-xl font-bold text-accent-400">{item.val}</div>
                  <div className="text-white/40 text-sm mt-0.5">{item.lbl}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-white/[0.02] border border-white/8 rounded-2xl p-8"
          >
            <h3 className="font-display font-bold text-xl mb-6 text-white">Les catégories</h3>
            <div className="space-y-4">
              {categories.map((cat) => (
                <div key={cat.label} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-400 mt-1.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-white text-sm">{cat.label}</div>
                    <div className="text-white/40 text-xs mt-0.5">{cat.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/5">
              <p className="text-white/30 text-sm">
                Divisions par tranche d'âge (16–24, 25–29, 30–34... 70+) dans chaque catégorie.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
