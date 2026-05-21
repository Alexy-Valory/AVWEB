import { motion } from 'framer-motion'

export default function HyroxFooter() {
  return (
    <footer className="border-t border-white/5 py-12 relative">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <a href="#" className="font-display text-lg font-bold tracking-tight flex items-center gap-2">
              <span className="text-accent-400">▶</span>
              <span className="text-white">entrainement</span>
              <span className="text-accent-400">-hyrox</span>
              <span className="text-white/40">.fr</span>
            </a>
            <p className="text-white/25 text-sm mt-2">
              Le site de référence pour progresser en Hyrox — depuis la France.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex gap-6 text-sm text-white/30">
              <a href="#format" className="hover:text-white/60 transition-colors">Le Format</a>
              <a href="#wod" className="hover:text-white/60 transition-colors">WOD</a>
              <a href="#competitions" className="hover:text-white/60 transition-colors">Compétitions</a>
              <a href="#programme" className="hover:text-white/60 transition-colors">Programme</a>
            </div>
            <p className="text-white/15 text-xs">
              © {new Date().getFullYear()} entrainement-hyrox.fr — Tous droits réservés
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
