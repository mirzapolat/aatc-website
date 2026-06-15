import { useState } from 'react'
import { getEmail, SOCIAL } from '../data/site'
import Reveal from '../components/Reveal'
import FloatingBoxes from '../components/FloatingBoxes'
import { Kicker } from '../components/ui'
import { MailIcon, InstagramIcon, DiscordIcon, ArrowRight } from '../components/Icons'
import DiscordNotice from '../components/DiscordNotice'

export default function Contact() {
  // The address is only assembled on user interaction so it never appears as a
  // plain mailto/string in the static HTML that crawlers scrape.
  const [revealed, setRevealed] = useState(false)

  return (
    <section className="relative overflow-hidden">
      <FloatingBoxes />
      <div className="container-prose relative z-10 py-16 md:py-20">
        <div className="animate-fade-up text-center">
          <div className="flex justify-center">
            <Kicker color="grape">Kontakt</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            So erreichst du uns
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Bei Fragen, Feedback, Themenvorschlägen, Kooperationsideen oder Interesse an einer
            Mitarbeit – melde dich gern. Wir freuen uns über Rückmeldungen, Themenideen und
            Menschen, die den Podcast mitgestalten möchten.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {/* E-Mail */}
          <Reveal className="h-full">
          <div className="lift h-full rounded-xl border border-ink/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-grape-tint text-grape">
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
          </div>
          </Reveal>

          {/* Social */}
          <Reveal delay={120} className="h-full">
          <div className="lift h-full rounded-xl border border-ink/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-frosting-tint text-frosting">
              <InstagramIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-ink">Social Media</h2>
            <p className="mt-2 text-ink/65">Folge uns und schreib uns eine DM.</p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={SOCIAL.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-ink/15 px-4 py-3 font-bold text-ink transition-colors hover:border-ink/40 hover:bg-cream-deep"
              >
                <InstagramIcon className="h-5 w-5 text-frosting" />
                Auf Instagram folgen
                <ArrowRight className="ml-auto h-4 w-4 text-ink/30 transition-transform group-hover:translate-x-1" />
              </a>
              <DiscordNotice
                label="Discord-Hinweis auf Kontaktseite öffnen"
                className="group flex items-center gap-3 rounded-lg border border-ink/15 px-4 py-3 font-bold text-ink transition-colors hover:border-ink/40 hover:bg-cream-deep"
              >
                <DiscordIcon className="h-5 w-5 text-grape" />
                Discord beitreten
                <ArrowRight className="ml-auto h-4 w-4 text-ink/30 transition-transform group-hover:translate-x-1" />
              </DiscordNotice>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
