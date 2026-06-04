import { Share2, MessageCircle, Users, Rss, Mail } from 'lucide-react'
import { Logo } from './Logo'
import { footerLinks } from '../../data/content'

const social = [
  { Icon: Share2, href: '#' },
  { Icon: MessageCircle, href: '#' },
  { Icon: Users, href: '#' },
  { Icon: Rss, href: '#' },
]

export function Footer() {
  return (
    <footer id="community" className="bg-guru-navy-dark text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-6 text-sm leading-relaxed max-w-sm text-white/70">
              Guru is a powerful learning management system that makes learning and
              teaching online easier for everyone. Start teaching online today.
            </p>
            <div className="flex gap-3 mt-6">
              {social.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:bg-guru-orange hover:border-guru-orange transition-colors text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif text-lg font-bold text-white uppercase mb-4">
                {title.charAt(0).toUpperCase() + title.slice(1)}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-guru-orange transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-serif text-lg font-bold text-white uppercase mb-4">
              Newsletter
            </h4>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-guru-orange"
              />
              <button
                type="submit"
                className="px-4 py-3 bg-guru-orange text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange-hover transition-colors flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Guru LMS. Learning Management System Replica.</p>
          <p>Built with React, TypeScript, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
