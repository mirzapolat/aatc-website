import { Link } from 'react-router-dom'
import { NAV_LINKS, SOCIAL, getEmail } from '../data/site'
import { InstagramIcon, YoutubeIcon, DiscordIcon, MailIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-prose grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-14 w-14 object-contain" />
            <span className="font-display text-xl font-bold leading-tight">
              ACE AROund <span className="text-frosting">the Cake</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            Der Podcast von und für Menschen auf dem aromantischen und/oder asexuellen Spektrum.
            Über Identitäten, Community, Repräsentation – und ein Stück Kuchen.
          </p>
          <div className="mt-6 flex gap-3">
            <SocialLink href={SOCIAL.instagram.url} label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={SOCIAL.youtube.url} label="YouTube">
              <YoutubeIcon className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={SOCIAL.discord.url} label="Discord">
              <DiscordIcon className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={`mailto:${getEmail()}`} label="E-Mail">
              <MailIcon className="h-5 w-5" />
            </SocialLink>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-frosting">Seiten</h3>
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
          <h3 className="font-display text-base font-bold text-frosting">Mehr</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/podcast" className="text-cream/75 transition-colors hover:text-frosting">
                Alle Folgen
              </Link>
            </li>
            <li>
              <Link to="/unterstuetzen" className="text-cream/75 transition-colors hover:text-frosting">
                Mitmachen & Spenden
              </Link>
            </li>
            <li>
              <Link to="/impressum" className="text-cream/75 transition-colors hover:text-frosting">
                Impressum
              </Link>
            </li>
            <li>
              <Link to="/datenschutz" className="text-cream/75 transition-colors hover:text-frosting">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} ACE AROund the Cake. Ein ehrenamtliches Projekt.</p>
          <p>Mit 🍰 und viel Herz gemacht.</p>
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
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-frosting hover:text-ink"
    >
      {children}
    </a>
  )
}
