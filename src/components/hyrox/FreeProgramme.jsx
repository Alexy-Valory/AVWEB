import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiDownload, HiCheckCircle } from 'react-icons/hi'

const programmes = [
  {
    id: 'debutant',
    label: 'Débutant',
    title: 'Plan 8 Semaines — Finir sa première Hyrox',
    perks: [
      '3 séances/semaine',
      'Pas de matériel spécifique requis',
      'Focus endurance + stations de base',
      'Progressions semaine par semaine',
    ],
    emoji: '🟢',
    tag: 'Le plus populaire',
  },
  {
    id: 'intermediaire',
    label: 'Intermédiaire',
    title: 'Plan 10 Semaines — Battre son chrono',
    perks: [
      '4 séances/semaine',
      'SkiErg, Rower & stations avancées',
      'Blocs de vitesse + force spécifique',
      'Simulation de course complète',
    ],
    emoji: '🟡',
    tag: null,
  },
]

export default function FreeProgramme() {
  const [selected, setSelected] = useState('debutant')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const prog = programmes.find((p) => p.id === selected)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <section id="programme" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 geometric-grid opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Value proposition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-accent-400 uppercase tracking-wider mb-6">
              Programmes Gratuits
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Un vrai programme,<br />
              <span className="text-accent-400">pas un PDF bâclé.</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">
              Des plans d'entraînement Hyrox structurés, testés et progressifs.
              Tu reçois le programme directement dans ta boîte mail — aucun abonnement requis.
            </p>

            <div className="space-y-4">
              {[
                'Progressions semaine par semaine',
                'Adapté à ton niveau actuel',
                'Basé sur la physiologie du Hyrox',
                'Mises à jour gratuites à vie',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <HiCheckCircle className="text-accent-400 text-xl shrink-0" />
                  <span className="text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {!submitted ? (
              <div className="bg-dark-700 border border-white/10 rounded-2xl p-8">
                <p className="text-white/40 text-sm font-medium mb-4">Choisir un programme :</p>

                {/* Programme selector */}
                <div className="grid grid-cols-1 gap-3 mb-8">
                  {programmes.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelected(p.id)}
                      className={`relative text-left p-5 rounded-xl border transition-all duration-200 ${
                        selected === p.id
                          ? 'border-accent-400/50 bg-accent-400/5'
                          : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                      }`}
                    >
                      {p.tag && (
                        <span className="absolute top-3 right-3 text-xs bg-accent-500/20 text-accent-400 border border-accent-500/20 rounded-full px-2.5 py-0.5 font-semibold">
                          {p.tag}
                        </span>
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg">{p.emoji}</span>
                        <div>
                          <div className="font-semibold text-white text-sm">{p.label}</div>
                          <div className="text-white/40 text-xs">{p.title}</div>
                        </div>
                      </div>
                      {selected === p.id && (
                        <ul className="mt-3 space-y-1.5">
                          {p.perks.map((perk) => (
                            <li key={perk} className="flex items-center gap-2 text-xs text-white/50">
                              <span className="w-1 h-1 rounded-full bg-accent-400" />
                              {perk}
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  ))}
                </div>

                {/* Email form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/40 text-sm font-medium mb-2">
                      Ton adresse email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-400/50 transition-colors text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-accent-500 hover:bg-accent-600 disabled:opacity-60 text-white font-bold px-6 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent-500/25 text-sm"
                  >
                    {loading ? (
                      <>Envoi en cours...</>
                    ) : (
                      <>
                        <HiDownload className="text-lg" />
                        Recevoir le programme gratuit
                      </>
                    )}
                  </button>
                  <p className="text-white/25 text-xs text-center">
                    Pas de spam. Désinscription en 1 clic. Tes données restent chez toi.
                  </p>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-dark-700 border border-accent-400/20 rounded-2xl p-10 text-center"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  C'est dans ta boîte !
                </h3>
                <p className="text-white/50 mb-6">
                  Vérifie tes spams si tu ne vois rien d'ici 2 minutes.
                  Le programme <strong className="text-white">{prog.label}</strong> est en route.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setEmail('') }}
                  className="text-accent-400 hover:text-accent-300 text-sm font-medium transition-colors"
                >
                  Récupérer l'autre programme aussi →
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
