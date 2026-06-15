import { Link } from 'react-router-dom'
import TeamGrid from '../components/TeamGrid'
import FaqAccordion from '../components/FaqAccordion'
import { SectionHeading, Blobs, Kicker, Squiggle, Drip } from '../components/ui'
import { ArrowRight } from '../components/Icons'

const MISSION = [
  {
    t: 'Zugänglich',
    d: 'Wissen niedrigschwellig vermitteln – mit Einstiegsfolgen und Transkripten auf Deutsch und Englisch.',
    bg: 'bg-grape-tint',
    rot: '-rotate-1',
    emoji: '🔑',
  },
  {
    t: 'Vielfältig',
    d: 'Intersektionale Perspektiven aus Feminismus, Medizin, Medien, Politik und Community zusammendenken.',
    bg: 'bg-frosting-tint',
    rot: 'rotate-1',
    emoji: '🌈',
  },
  {
    t: 'Verbindend',
    d: 'Menschen vernetzen, Community-Events ermöglichen und Raum für Austausch schaffen.',
    bg: 'bg-leaf-tint',
    rot: '-rotate-1',
    emoji: '🤝',
  },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <Blobs />
        <div className="container-prose py-16 text-center md:py-24">
          <div className="flex justify-center">
            <Kicker color="grape">Über uns</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Ein Stück{' '}
            <span className="relative inline-block text-grape">
              Sichtbarkeit
              <Squiggle className="absolute -bottom-1 left-0 h-3 w-full" color="text-leaf" />
            </span>{' '}
            – mit Kuchen
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink/70">
            Hinter ACE AROund the Cake steht ein ehrenamtliches Team, das das aromantische und
            asexuelle Spektrum hörbar machen möchte.
          </p>
        </div>
      </section>

      {/* Unser Ziel */}
      <section className="container-prose py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.5fr] md:items-start">
          <SectionHeading eyebrow="Unser Ziel" title="Vielfalt sichtbar machen" color="frosting" />
          <div className="space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              ACE AROund the Cake möchte die Diversität des aromantischen und asexuellen Spektrums
              sichtbar machen. Dabei geht es nicht nur um Begriffe und Definitionen, sondern auch um
              persönliche Erfahrungen, gesellschaftliche Normen, intersektionale Perspektiven,
              Medien, Politik, Feminismus, Medizin, Beziehungen und Community.
            </p>
            <p>
              Der Podcast soll Wissen vermitteln, neue Perspektiven eröffnen und Menschen
              zusammenbringen, die sich mit Asexualität, Aromantik oder verwandten Themen
              beschäftigen.
            </p>
          </div>
        </div>
      </section>

      {/* Wer wir sind */}
      <Drip top="text-cream" bottom="bg-grape-tint" />
      <section className="bg-grape-tint">
        <div className="container-prose py-16 md:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.5fr] md:items-start">
            <SectionHeading eyebrow="Wer wir sind" title="Viele Hände, viele Perspektiven" color="grape" />
            <div className="space-y-4 text-lg leading-relaxed text-ink/75">
              <p>
                Hinter ACE AROund the Cake steht ein ehrenamtliches Team mit unterschiedlichen
                Interessen, Hintergründen und Aufgabenbereichen. Zum Team gehören Menschen, die
                Folgen konzipieren, moderieren, recherchieren, schneiden, Transkripte erstellen,
                Social Media betreuen, die Webseite pflegen und Veranstaltungen mitorganisieren.
              </p>
              <p>
                Das Team bringt vielfältige Perspektiven aus Studium, Aktivismus, Musik, Literatur,
                Sprache, Technik, Medien, queerer Bildungsarbeit, Feminismus und Community-Arbeit
                ein.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Drip top="text-grape-tint" bottom="bg-cream" />

      {/* Mission */}
      <section className="container-prose py-16 md:py-20">
        <SectionHeading eyebrow="Mission" title="Wofür wir stehen" color="grape" center />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {MISSION.map((m) => (
            <div
              key={m.t}
              className={`rounded-[1.75rem] border-2 border-ink p-7 shadow-pop transition-transform duration-150 hover:rotate-0 ${m.bg} ${m.rot}`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink bg-white text-2xl">
                {m.emoji}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">{m.t}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{m.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team (compact) */}
      <Drip top="text-cream" bottom="bg-leaf-tint" />
      <section className="bg-leaf-tint">
        <div className="container-prose py-16 md:py-20">
          <SectionHeading
            eyebrow="Das Team"
            title="Wer ACE AROund the Cake macht"
            color="leaf"
            center
          />
          <div className="mt-12">
            <TeamGrid compact />
          </div>
        </div>
      </section>
      <Drip top="text-leaf-tint" bottom="bg-cream" />

      {/* FAQ */}
      <section className="container-prose py-16 md:py-20">
        <SectionHeading eyebrow="FAQ" title="Häufige Fragen" color="frosting" center />
        <div className="mt-12">
          <FaqAccordion />
        </div>
        <div className="mt-12 text-center">
          <p className="font-bold text-ink/70">Noch eine Frage offen?</p>
          <Link to="/kontakt" className="btn-primary mt-4">
            Schreib uns
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
      <Drip top="text-cream" bottom="bg-ink" />
    </>
  )
}
