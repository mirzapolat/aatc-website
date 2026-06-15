import { Link } from 'react-router-dom'
import { EPISODES } from '../data/episodes'
import EpisodeCard from '../components/EpisodeCard'
import TeamGrid from '../components/TeamGrid'
import { SectionHeading, Blobs, Kicker, Squiggle, Drip } from '../components/ui'
import { PlayIcon, ArrowRight } from '../components/Icons'

export default function Home() {
  const latest = EPISODES.slice(0, 5)
  const total = Math.max(...EPISODES.map((e) => e.number))

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <Blobs />
        <div className="container-prose grid grid-cols-1 items-center gap-14 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <Kicker color="frosting">Der a*spec Podcast</Kicker>
            <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
              ACE AROund
              <br />
              the{' '}
              <span className="relative inline-block text-grape">
                Cake
                <Squiggle className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4" />
              </span>
              <span className="text-frosting"> 🍰</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
              Der Podcast von und für Menschen auf dem aromantischen und/oder asexuellen Spektrum –
              über Identitäten, Lebensentwürfe, Community-Erfahrungen und mediale Repräsentation.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/podcast" className="btn-primary">
                <PlayIcon className="h-5 w-5" />
                Folgen anhören
              </Link>
              <Link to="/ueber-uns" className="btn-ghost">
                Mehr über uns
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-ink/55">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-leaf ring-2 ring-ink" />
                {total}+ Folgen
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-grape ring-2 ring-ink" />
                Spotify · Apple · YouTube
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-frosting ring-2 ring-ink" />
                Monatlich bei RadaR
              </span>
            </div>
          </div>

          {/* Artwork */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rotate-6 rounded-[2.75rem] bg-gradient-to-br from-grape/25 via-frosting/25 to-leaf/25 blur-xl" />
            <div className="animate-float-slow rounded-[2.5rem] border-2 border-ink bg-frosting-tint p-7 shadow-pop-lg">
              <img src="/logo.png" alt="ACE AROund the Cake Logo" className="mx-auto w-full" />
            </div>

            {/* Floating sticker badges */}
            <div className="absolute -left-3 top-6 -rotate-6 rounded-2xl border-2 border-ink bg-white px-4 py-2 shadow-pop-sm sm:-left-8">
              <p className="text-xs font-extrabold uppercase tracking-wider text-grape">Neu 🎙</p>
              <p className="font-display text-sm font-bold text-ink">Folge {total}</p>
            </div>
            <div className="absolute -right-2 bottom-8 rotate-6 rounded-2xl border-2 border-ink bg-leaf px-4 py-2 text-white shadow-pop-sm sm:-right-6">
              <p className="font-display text-sm font-bold">aspec* &amp; proud</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission strip (bold band) ──────────────────────────────────── */}
      <Drip top="text-cream" bottom="bg-ink" />
      <section className="bg-ink text-cream">
        <div className="container-prose grid grid-cols-1 gap-px overflow-hidden rounded-[2rem] py-0 sm:grid-cols-3">
          {[
            { n: '01', t: 'Sichtbar machen', d: 'Die ganze Vielfalt des a*Spektrums zeigen.', c: 'text-frosting' },
            { n: '02', t: 'Wissen teilen', d: 'Zugänglich, ohne Vorwissen, mit Tiefe.', c: 'text-leaf-soft' },
            { n: '03', t: 'Vernetzen', d: 'Eine Community zusammenbringen.', c: 'text-grape-soft' },
          ].map((item) => (
            <div key={item.t} className="py-12 sm:px-6 sm:first:pl-0">
              <span className={`font-display text-sm font-bold ${item.c}`}>{item.n}</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-cream">{item.t}</h3>
              <p className="mt-2 text-cream/70">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Neueste Folgen ─────────────────────────────────────────────── */}
      <Drip top="text-ink" bottom="bg-cream" />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <div className="container-prose py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Neueste Folgen"
              title="Frisch aus dem Ofen"
              subtitle="Die fünf aktuellsten Episoden – tiefer rein geht's auf der Podcast-Seite."
            />
            <Link to="/podcast" className="btn-ghost hidden sm:inline-flex">
              Alle Folgen
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5">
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
        </div>
      </section>

      {/* ── Team ───────────────────────────────────────────────────────── */}
      <Drip top="text-cream" bottom="bg-leaf-tint" />
      <section className="bg-leaf-tint">
        <div className="container-prose py-20">
          <SectionHeading
            eyebrow="Unser Team"
            title="Die Menschen hinter dem Kuchen"
            subtitle="Ein ehrenamtliches Team mit vielfältigen Perspektiven – aus Studium, Aktivismus, Musik, Literatur, Technik und Community-Arbeit."
            color="leaf"
            center
          />
          <div className="mt-14">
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
      <Drip top="text-leaf-tint" bottom="bg-ink" />
    </>
  )
}
