import { Link } from 'react-router-dom'
import { NAV_LINKS, SOCIAL, getEmail } from '../data/site'
import { InstagramIcon, YoutubeIcon, DiscordIcon, MailIcon } from './Icons'
import DiscordNotice from './DiscordNotice'

const MORE_LINKS = [
  { to: '/podcast', label: 'Alle Folgen' },
  { to: '/unterstuetzen', label: 'Spenden' },
  { to: '/unterstuetzen', label: 'Mitmachen' },
  { to: '/kontakt', label: 'Kontakt' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      {/* Accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-grape via-frosting to-leaf" />

      <div className="container-prose grid grid-cols-2 gap-x-8 gap-y-10 py-16 md:grid-cols-[1.6fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-12 w-12 object-contain" />
            <span className="font-display text-xl font-bold leading-tight">
              ACE AROund <span className="text-frosting">the Cake</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
            Der Podcast von und für Menschen auf dem aromantischen und/oder asexuellen Spektrum.
          </p>
          <div className="mt-6 flex gap-3">
            <SocialLink href={SOCIAL.instagram.url} label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={SOCIAL.youtube.url} label="YouTube">
              <YoutubeIcon className="h-5 w-5" />
            </SocialLink>
            <DiscordNotice
              label="Discord-Hinweis im Footer öffnen"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-cream transition-colors hover:bg-frosting hover:text-ink"
            >
              <DiscordIcon className="h-5 w-5" />
            </DiscordNotice>
            <SocialLink href={`mailto:${getEmail()}`} label="E-Mail">
              <MailIcon className="h-5 w-5" />
            </SocialLink>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cream/45">Seiten</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-cream/75 transition-colors hover:text-frosting">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cream/45">Mehr</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {MORE_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-cream/75 transition-colors hover:text-frosting">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar with legal links */}
      <div className="border-t border-white/10">
        <div className="container-prose flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} ACE AROund the Cake. Ein ehrenamtliches Projekt.</p>
          <div className="flex gap-5">
            <Link to="/impressum" className="transition-colors hover:text-frosting">
              Impressum
            </Link>
            <Link to="/datenschutz" className="transition-colors hover:text-frosting">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-cream transition-colors hover:bg-frosting hover:text-ink"
    >
      {children}
    </a>
  )
}
