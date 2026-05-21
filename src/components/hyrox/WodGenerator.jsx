import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const exercises = {
  cardio: [
    { name: 'SkiErg', unit: 'm', values: [500, 750, 1000] },
    { name: 'Rowing', unit: 'm', values: [500, 750, 1000] },
    { name: 'Assault Bike', unit: 'cal', values: [15, 20, 25] },
    { name: 'Run', unit: 'm', values: [400, 600, 800] },
  ],
  force: [
    { name: 'Wall Balls', unit: 'reps', values: [20, 30, 40] },
    { name: 'Kettlebell Swings', unit: 'reps', values: [20, 25, 30] },
    { name: 'Deadlift', unit: 'reps', values: [8, 10, 12] },
    { name: 'DB Thrusters', unit: 'reps', values: [12, 15, 20] },
    { name: 'Farmers Carry', unit: 'm', values: [50, 75, 100] },
    { name: 'Box Step-ups', unit: 'reps', values: [20, 30, 40] },
  ],
  funcFitness: [
    { name: 'Burpee Broad Jumps', unit: 'm', values: [20, 30, 40] },
    { name: 'Sandbag Lunges', unit: 'm', values: [25, 50, 75] },
    { name: 'Med Ball Slams', unit: 'reps', values: [20, 25, 30] },
    { name: 'Pull-ups', unit: 'reps', values: [8, 10, 15] },
    { name: 'Push-ups', unit: 'reps', values: [15, 20, 30] },
    { name: 'Sled Push (simulé)', unit: 'm', values: [20, 30, 40] },
  ],
}

const formats = [
  { id: 'amrap', label: 'AMRAP', desc: 'As Many Rounds As Possible', durationOptions: ['10 min', '15 min', '20 min'] },
  { id: 'fortime', label: 'For Time', desc: 'Le plus vite possible', durationOptions: ['3 rounds', '4 rounds', '5 rounds'] },
  { id: 'emom', label: 'EMOM', desc: 'Every Minute On the Minute', durationOptions: ['10 min', '15 min', '20 min'] },
]

const levels = [
  { id: 'debutant', label: 'Débutant', valIdx: 0 },
  { id: 'intermediaire', label: 'Intermédiaire', valIdx: 1 },
  { id: 'avance', label: 'Avancé', valIdx: 2 },
]

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

function generateWod(level) {
  const format = pick(formats)
  const valIdx = levels.find((l) => l.id === level).valIdx
  const duration = format.durationOptions[valIdx]

  const cardio = pick(exercises.cardio)
  const force1 = pick(exercises.force)
  let force2 = pick(exercises.force)
  while (force2.name === force1.name) force2 = pick(exercises.force)
  const func1 = pick(exercises.funcFitness)

  const movements = shuffle([
    `${cardio.values[valIdx]} ${cardio.unit} ${cardio.name}`,
    `${force1.values[valIdx]} ${force1.unit} ${force1.name}`,
    `${force2.values[valIdx]} ${force2.unit} ${force2.name}`,
    `${func1.values[valIdx]} ${func1.unit} ${func1.name}`,
  ])

  return { format, duration, movements }
}

const tips = [
  'Commence à 70% de ton effort max, tu remercieras plus tard.',
  'Garde un rythme constant au SkiErg — ne pars pas trop fort.',
  'Sur les Burpee Broad Jumps, pense progression régulière.',
  'Hydrate-toi avant, pas pendant (sur les courtes durées).',
  'Le Wall Ball : recule assez du mur pour un mouvement fluide.',
  'Enregistre ton temps — ce que tu mesures, tu l\'améliores.',
]

export default function WodGenerator() {
  const [level, setLevel] = useState('intermediaire')
  const [wod, setWod] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setWod(generateWod(level))
      setIsGenerating(false)
    }, 400)
  }

  return (
    <section id="wod" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-4">
            Générateur de WOD
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-5">
            Plus d'excuses pour ne pas <span className="gradient-text">s'entraîner</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Un WOD orienté Hyrox généré en un clic. Adapté à ton niveau, directement applicable.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Level selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <p className="text-white/40 text-sm font-medium mb-3 text-center">Ton niveau :</p>
            <div className="flex gap-3 justify-center">
              {levels.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLevel(l.id)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    level === l.id
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                      : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Generate button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-10"
          >
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="group relative inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 text-base overflow-hidden"
            >
              <motion.span
                animate={isGenerating ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 0.4, ease: 'linear' }}
                className="text-xl"
              >
                ⚡
              </motion.span>
              {isGenerating ? 'Génération...' : 'Générer mon WOD'}
            </button>
          </motion.div>

          {/* WOD Result */}
          <AnimatePresence mode="wait">
            {wod && !isGenerating && (
              <motion.div
                key={JSON.stringify(wod)}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-dark-700 border border-white/10 rounded-2xl overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-500/20 to-accent-500/10 border-b border-white/8 px-6 py-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-white/40 font-mono uppercase tracking-widest">Format</span>
                      <div className="font-display text-2xl font-bold text-white mt-0.5">{wod.format.label}</div>
                      <div className="text-white/50 text-sm">{wod.format.desc}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-white/40 font-mono uppercase tracking-widest">Durée / Volume</span>
                      <div className="font-display text-2xl font-bold text-accent-400 mt-0.5">{wod.duration}</div>
                    </div>
                  </div>
                </div>

                {/* Movements */}
                <div className="px-6 py-6">
                  <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-4">Mouvements</p>
                  <ul className="space-y-3">
                    {wod.movements.map((move, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-xl px-5 py-3.5"
                      >
                        <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 font-bold text-xs flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-white font-medium">{move}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Pro tip */}
                  <div className="mt-6 flex gap-3 bg-accent-500/8 border border-accent-500/15 rounded-xl px-5 py-4">
                    <span className="text-accent-400 text-lg shrink-0">💡</span>
                    <p className="text-white/60 text-sm">{pick(tips)}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!wod && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 border border-dashed border-white/10 rounded-2xl"
            >
              <div className="text-4xl mb-3">🏃</div>
              <p className="text-white/30 text-sm">Ton WOD apparaîtra ici.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
