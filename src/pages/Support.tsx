import { Link } from 'react-router-dom'
import { PAYPAL_URL } from '../data/site'
import Reveal from '../components/Reveal'
import FloatingBoxes from '../components/FloatingBoxes'
import { SectionHeading, Kicker } from '../components/ui'
import { HeartIcon, ArrowRight } from '../components/Icons'

const MITMACHEN = [
  'Social Media, insbesondere Instagram',
  'Newsletter und Öffentlichkeitsarbeit',
  'Organisation von Podcastfolgen oder Events',
  'Recherche und inhaltliche Vorbereitung',
  'Moderation oder Mitwirkung in einzelnen Folgen',
  'Schnitt von Podcastfolgen',
  'Transkripte, Übersetzungen und Webseite',
]

const BIETEN = [
  'Eigene Ideen einbringen',
  'Podcastfolgen mitgestalten',
  'Dich mit anderen aus dem a*Kontext vernetzen',
  'An Community-Events teilnehmen',
]

export default function Support() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <FloatingBoxes />
        <div className="container-prose relative z-10 animate-fade-up py-16 text-center md:py-20">
          <div className="flex justify-center">
            <Kicker color="frosting">Unterstützen</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Hilf mit, den Podcast am Leben zu halten
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            ACE AROund the Cake ist ein ehrenamtliches Projekt. Du kannst auf verschiedene Weise
            dazu beitragen, dass es weitergeht.
          </p>
        </div>
      </section>

      <section className="container-prose grid grid-cols-1 gap-6 py-16 lg:grid-cols-2">
        {/* Spenden */}
        <Reveal className="h-full">
        <div className="lift flex h-full flex-col rounded-xl border border-ink/10 bg-white p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-grape-tint text-grape">
            <HeartIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-6 font-display text-2xl font-bold text-ink">Spenden</h2>
          <p className="mt-3 leading-relaxed text-ink/70">
            Spenden helfen, laufende Kosten zu decken und die Podcastarbeit langfristig
            fortzuführen. Jeder Beitrag unterstützt die Produktion neuer Folgen, die technische
            Infrastruktur und die Sichtbarkeit des Projekts. Spenden sind per PayPal möglich.
          </p>
          <a href={PAYPAL_URL} target="_blank" rel="noreferrer" className="btn-primary mt-8 self-start">
            <HeartIcon className="h-5 w-5" />
            Per PayPal spenden
          </a>
        </div>
        </Reveal>

        {/* Mitmachen */}
        <Reveal delay={120} className="h-full">
        <div className="lift flex h-full flex-col rounded-xl border border-ink/10 bg-white p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-leaf-tint font-display text-xl font-bold text-leaf">
            +
          </span>
          <h2 className="mt-6 font-display text-2xl font-bold text-ink">Mitmachen</h2>
          <p className="mt-3 leading-relaxed text-ink/70">
            Das Team freut sich über Menschen, die sich einbringen möchten – Unterstützung wird
            unter anderem gesucht in:
          </p>
          <ul className="mt-5 space-y-2.5">
            {MITMACHEN.map((item) => (
              <li key={item} className="flex items-start gap-3 text-ink/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink/70">
            Auch einzelne Themenideen, Gastbeiträge oder einmalige Mitwirkungen sind willkommen.
          </p>
          <Link to="/kontakt" className="btn-primary mt-8 self-start">
            Mitmachen & Kontakt
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        </Reveal>
      </section>

      {/* Was wir bieten */}
      <section className="relative overflow-hidden bg-cream-deep">
        <FloatingBoxes />
        <div className="container-prose relative z-10 py-16">
          <SectionHeading
            eyebrow="Was wir bieten"
            title="Werde Teil der Community"
            color="frosting"
            center
          />
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {BIETEN.map((item, i) => (
              <Reveal key={item} delay={(i % 2) * 90}>
                <div className="lift flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-frosting" />
                  <span className="font-semibold text-ink">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
