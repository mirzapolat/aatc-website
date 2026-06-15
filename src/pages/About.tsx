import { Link } from 'react-router-dom'
import TeamGrid from '../components/TeamGrid'
import FaqAccordion from '../components/FaqAccordion'
import Reveal from '../components/Reveal'
import FloatingBoxes from '../components/FloatingBoxes'
import { SectionHeading, Kicker } from '../components/ui'
import { ArrowRight } from '../components/Icons'

const MISSION = [
  {
    n: '01',
    t: 'Zugänglich',
    d: 'Wissen niedrigschwellig vermitteln – mit Einstiegsfolgen und Transkripten auf Deutsch und Englisch.',
    c: 'text-grape',
  },
  {
    n: '02',
    t: 'Vielfältig',
    d: 'Intersektionale Perspektiven aus Feminismus, Medizin, Medien, Politik und Community zusammendenken.',
    c: 'text-frosting',
  },
  {
    n: '03',
    t: 'Verbindend',
    d: 'Menschen vernetzen, Community-Events ermöglichen und Raum für Austausch schaffen.',
    c: 'text-leaf',
  },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <FloatingBoxes />
        <div className="container-prose relative z-10 animate-fade-up py-16 text-center md:py-20">
          <div className="flex justify-center">
            <Kicker color="grape">Über uns</Kicker>
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Ein Stück Sichtbarkeit
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Hinter ACE AROund the Cake steht ein ehrenamtliches Team, das das aromantische und
            asexuelle Spektrum hörbar machen möchte.
          </p>
        </div>
      </section>

      {/* Unser Ziel */}
      <section className="container-prose py-16">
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
      <section className="bg-cream-deep">
        <div className="container-prose py-16">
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

      {/* Mission */}
      <section className="container-prose py-16">
        <SectionHeading eyebrow="Mission" title="Wofür wir stehen" color="grape" center />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {MISSION.map((m, i) => (
            <Reveal key={m.t} delay={i * 100} className="h-full">
              <div className="lift h-full rounded-xl border border-ink/10 bg-white p-7">
                <span className={`font-display text-sm font-bold ${m.c}`}>{m.n}</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{m.t}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{m.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="relative overflow-hidden bg-cream-deep">
        <FloatingBoxes />
        <div className="container-prose relative z-10 py-16">
          <SectionHeading
            eyebrow="Das Team"
            title="Wer ACE AROund the Cake macht"
            color="leaf"
            center
          />
          <div className="mt-12">
            <TeamGrid />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-prose py-16">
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
    </>
  )
}
