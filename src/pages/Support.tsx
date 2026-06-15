import { Link } from 'react-router-dom'
import { PAYPAL_URL } from '../data/site'
import { SectionHeading, Blobs, Kicker, Squiggle, Drip } from '../components/ui'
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
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <Blobs />
        <div className="container-prose py-16 text-center md:py-24">
          <div className="flex justify-center">
            <Kicker color="frosting">Unterstützen</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Hilf mit, den{' '}
            <span className="relative inline-block text-frosting">
              Kuchen
              <Squiggle className="absolute -bottom-1 left-0 h-3 w-full" color="text-grape" />
            </span>{' '}
            größer zu machen
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink/70">
            ACE AROund the Cake ist ein ehrenamtliches Projekt. Du kannst auf verschiedene Weise
            dazu beitragen, dass es weitergeht.
          </p>
        </div>
      </section>

      <section className="container-prose grid grid-cols-1 gap-8 py-12 lg:grid-cols-2">
        {/* Spenden */}
        <div className="flex flex-col rounded-[2rem] border-2 border-ink bg-gradient-to-br from-grape to-grape-soft p-8 text-white shadow-pop-lg">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/40 bg-white/20">
            <HeartIcon className="h-7 w-7" />
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold">Spenden</h2>
          <p className="mt-3 leading-relaxed text-white/85">
            Spenden helfen, laufende Kosten zu decken und die Podcastarbeit langfristig
            fortzuführen. Jeder Beitrag unterstützt die Produktion neuer Folgen, die technische
            Infrastruktur und die Sichtbarkeit des Projekts.
          </p>
          <p className="mt-3 leading-relaxed text-white/85">Spenden sind per PayPal möglich.</p>
          <a
            href={PAYPAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn mt-8 self-start bg-white text-grape"
          >
            <HeartIcon className="h-5 w-5" />
            Per PayPal spenden
          </a>
        </div>

        {/* Mitmachen */}
        <div className="flex flex-col rounded-[2rem] border-2 border-ink bg-leaf-tint p-8 shadow-pop-lg">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink bg-leaf text-white font-display text-2xl font-bold">
            ✶
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-ink">Mitmachen</h2>
          <p className="mt-3 leading-relaxed text-ink/75">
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
          <p className="mt-5 text-ink/75">
            Auch einzelne Themenideen, Gastbeiträge oder einmalige Mitwirkungen sind willkommen.
          </p>
          <Link to="/kontakt" className="btn-primary mt-8 self-start">
            Mitmachen & Kontakt
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Was wir bieten */}
      <Drip top="text-cream" bottom="bg-cream-deep" />
      <section className="bg-cream-deep">
        <div className="container-prose py-16 md:py-20">
          <SectionHeading
            eyebrow="Was wir bieten"
            title="Werde Teil der Community"
            color="frosting"
            center
          />
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {BIETEN.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-3xl border-2 border-ink bg-white p-5 shadow-pop-sm transition-transform duration-150 hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-frosting-tint text-frosting">
                  🍰
                </span>
                <span className="font-semibold text-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Drip top="text-cream-deep" bottom="bg-ink" />
    </>
  )
}
