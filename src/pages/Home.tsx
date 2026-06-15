import { Link } from 'react-router-dom'
import { EPISODES } from '../data/episodes'
import EpisodeCard from '../components/EpisodeCard'
import TeamGrid from '../components/TeamGrid'
import { SectionHeading, Kicker } from '../components/ui'
import { PlayIcon, ArrowRight } from '../components/Icons'

export default function Home() {
  const latest = EPISODES.slice(0, 5)

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="border-b border-ink/10">
        <div className="container-prose grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <Kicker color="grape">Der a*spec Podcast</Kicker>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
              ACE AROund <span className="text-grape">the Cake</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Der Podcast von und für Menschen auf dem aromantischen und/oder asexuellen Spektrum –
              über Identitäten, Lebensentwürfe, Community-Erfahrungen und mediale Repräsentation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/podcast" className="btn-primary">
                <PlayIcon className="h-5 w-5" />
                Folgen anhören
              </Link>
              <Link to="/ueber-uns" className="btn-ghost">
                Mehr über uns
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="rounded-2xl border border-ink/10 bg-cream-deep p-8">
              <img src="/logo.png" alt="ACE AROund the Cake Logo" className="mx-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission strip ──────────────────────────────────────────────── */}
      <section className="bg-ink text-cream">
        <div className="container-prose grid grid-cols-1 gap-10 py-14 sm:grid-cols-3">
          {[
            { n: '01', t: 'Sichtbar machen', d: 'Die ganze Vielfalt des a*Spektrums zeigen.', c: 'text-frosting' },
            { n: '02', t: 'Wissen teilen', d: 'Zugänglich, ohne Vorwissen, mit Tiefe.', c: 'text-leaf-soft' },
            { n: '03', t: 'Vernetzen', d: 'Eine Community zusammenbringen.', c: 'text-grape-soft' },
          ].map((item) => (
            <div key={item.t}>
              <span className={`font-display text-sm font-bold ${item.c}`}>{item.n}</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-cream">{item.t}</h3>
              <p className="mt-2 text-cream/70">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Neueste Folgen ─────────────────────────────────────────────── */}
      <section className="container-prose py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Neueste Folgen"
            title="Aktuelle Episoden"
            subtitle="Die fünf neuesten Folgen – alle weiteren findest du auf der Podcast-Seite."
          />
          <Link to="/podcast" className="btn-ghost hidden sm:inline-flex">
            Alle Folgen
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4">
          {latest.map((ep) => (
            <EpisodeCard key={ep.slug} episode={ep} />
          ))}
        </div>
        <div className="mt-8 sm:hidden">
          <Link to="/podcast" className="btn-ghost w-full">
            Alle Folgen
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* ── Team ───────────────────────────────────────────────────────── */}
      <section className="border-t border-ink/10 bg-cream-deep">
        <div className="container-prose py-20">
          <SectionHeading
            eyebrow="Unser Team"
            title="Die Menschen hinter dem Podcast"
            subtitle="Ein ehrenamtliches Team mit vielfältigen Perspektiven – aus Studium, Aktivismus, Musik, Literatur, Technik und Community-Arbeit."
            color="leaf"
            center
          />
          <div className="mt-12">
            <TeamGrid />
          </div>
          <div className="mt-12 text-center">
            <Link to="/ueber-uns" className="btn-primary">
              Mehr über uns erfahren
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
