import { HiOutlineMail } from 'react-icons/hi'
import { FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'

const socialLinks = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaTiktok, href: '#', label: 'TikTok' },
  { icon: HiOutlineMail, href: 'mailto:contact@alexyvalory.com', label: 'Email' },
]

const footerLinks = [
  { label: 'Accueil', href: '#' },
  { label: 'Programme', href: '#solution' },
  { label: 'Méthode', href: '#process' },
  { label: 'Témoignages', href: '#testimonials' },
  { label: 'À propos', href: '#about' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto section-padding py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="font-display text-xl font-bold tracking-tight inline-block mb-4">
              <span className="text-white">Alexy</span>
              <span className="gradient-text ml-1">Valory</span>
            </a>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Guides et programmes pour l&apos;Hyrox, le CrossFit et la course à pied. Entraîne-toi plus intelligemment.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Navigation</h4>
            <div className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  className="text-sm text-white/30 hover:text-white/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Suivre</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Alexy Valory. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">Mentions légales</a>
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
