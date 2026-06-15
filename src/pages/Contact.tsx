import { useState } from 'react'
import { EMAIL_PARTS, getEmail, SOCIAL } from '../data/site'
import { Blobs, Kicker, Squiggle, Drip } from '../components/ui'
import { MailIcon, InstagramIcon, DiscordIcon } from '../components/Icons'

export default function Contact() {
  // The address is only assembled on user interaction so it never appears as a
  // plain mailto/string in the static HTML that crawlers scrape.
  const [revealed, setRevealed] = useState(false)

  return (
    <>
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
      <Blobs />
      <div className="container-prose py-16 md:py-24">
        <div className="text-center">
          <div className="flex justify-center">
            <Kicker color="grape">Kontakt</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            So{' '}
            <span className="relative inline-block text-grape">
              erreichst
              <Squiggle className="absolute -bottom-1 left-0 h-3 w-full" color="text-frosting" />
            </span>{' '}
            du uns
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Bei Fragen, Feedback, Themenvorschlägen, Kooperationsideen oder Interesse an einer
            Mitarbeit – melde dich gern. Wir freuen uns über Rückmeldungen, Themenideen und
            Menschen, die den Podcast mitgestalten möchten.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {/* E-Mail */}
          <div className="rounded-[1.75rem] border-2 border-ink bg-white p-8 shadow-pop">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-grape-tint text-grape">
              <MailIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-ink">E-Mail</h2>
            <p className="mt-2 text-ink/65">Schreib uns direkt eine Nachricht.</p>
            {revealed ? (
              <a
                href={`mailto:${getEmail()}`}
                className="mt-5 inline-block break-all font-bold text-grape hover:underline"
              >
                {getEmail()}
              </a>
            ) : (
              <button onClick={() => setRevealed(true)} className="btn-primary mt-5">
                <MailIcon className="h-5 w-5" />
                E-Mail-Adresse anzeigen
              </button>
            )}
            <p className="mt-4 text-sm text-ink/40" aria-hidden>
              {EMAIL_PARTS.user} [at] {EMAIL_PARTS.domain} [dot] {EMAIL_PARTS.tld}
            </p>
          </div>

          {/* Social */}
          <div className="rounded-[1.75rem] border-2 border-ink bg-white p-8 shadow-pop">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-frosting-tint text-frosting">
              <InstagramIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-ink">Social Media</h2>
            <p className="mt-2 text-ink/65">Folge uns und schreib uns eine DM.</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={SOCIAL.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 font-bold text-ink transition-colors hover:text-grape"
                >
                  <InstagramIcon className="h-5 w-5 text-frosting" />
                  {SOCIAL.instagram.handle}
                </a>
              </li>
              <li className="flex items-center gap-3 font-bold text-ink">
                <DiscordIcon className="h-5 w-5 text-grape" />
                <span>
                  Discord: {SOCIAL.discord.handle}
                  <span className="block text-sm font-medium text-ink/50">
                    Discord-Name: acearoundthecake
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <Drip top="text-cream" bottom="bg-ink" />
    </>
  )
}
