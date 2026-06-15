import { useMemo, useState } from 'react'
import { EPISODES, CATEGORIES } from '../data/episodes'
import EpisodeCard from '../components/EpisodeCard'
import ListenPlatforms from '../components/ListenPlatforms'
import Reveal from '../components/Reveal'
import FloatingBoxes from '../components/FloatingBoxes'
import { SectionHeading, Kicker } from '../components/ui'
import { SearchIcon } from '../components/Icons'

export default function Podcast() {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EPISODES.filter((ep) => {
      const matchesCat = !activeCat || ep.categories.includes(activeCat)
      const matchesQuery =
        !q ||
        ep.title.toLowerCase().includes(q) ||
        ep.excerpt.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        ep.categories.some((c) => c.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [query, activeCat])

  return (
    <>
      {/* ── Listen everywhere ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <FloatingBoxes tone="dark" />
        <div className="container-prose relative z-10 grid grid-cols-1 items-center gap-12 py-16 md:py-20 lg:grid-cols-[1fr_0.85fr]">
          <div className="animate-fade-up">
            <Kicker color="frosting">Podcast hören</Kicker>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cream sm:text-5xl">
              Überall, wo du Podcasts hörst
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
              ACE AROund the Cake gibt es auf allen gängigen Plattformen. Wähle einfach deine
              bevorzugte App.
            </p>
            <div className="mt-8 rounded-xl border border-cream/15 bg-white/5 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-frosting">Auch im Radio</p>
              <p className="mt-2 leading-relaxed text-cream/80">
                In Kooperation mit <strong className="text-cream">RadaR – Radio Darmstadt</strong>{' '}
                läuft jeden letzten Sonntag im Monat um 18 Uhr eine Folge zu einem A*-Thema.
              </p>
            </div>
          </div>

          <div className="animate-fade-up rounded-2xl bg-cream p-6 shadow-xl shadow-black/20 sm:p-7" style={{ animationDelay: '0.15s' }}>
            <p className="mb-4 font-display text-lg font-bold text-ink">Direkt anhören</p>
            <ListenPlatforms />
          </div>
        </div>
      </section>

      {/* ── All episodes ───────────────────────────────────────────────── */}
      <section className="container-prose py-16 md:py-20">
        <SectionHeading
          eyebrow="Alle Folgen"
          title="Stöbern & entdecken"
          subtitle="Durchsuche alle Episoden oder filtere nach Themen."
          color="grape"
        />

        {/* Search */}
        <div className="mt-8 max-w-xl">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Folgen durchsuchen…"
              className="w-full rounded-lg border border-ink/15 bg-white py-3.5 pl-12 pr-4 font-semibold text-ink outline-none transition-colors placeholder:font-normal placeholder:text-ink/40 focus:border-grape"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-5 flex flex-wrap gap-2">
          <FilterChip active={activeCat === null} onClick={() => setActiveCat(null)}>
            Alle
          </FilterChip>
          {CATEGORIES.map((cat) => (
            <FilterChip key={cat} active={activeCat === cat} onClick={() => setActiveCat(cat)}>
              {cat}
            </FilterChip>
          ))}
        </div>

        {/* Results */}
        <p className="mt-6 text-sm font-bold text-ink/50">
          {filtered.length} {filtered.length === 1 ? 'Folge' : 'Folgen'}
        </p>
        <div className="mt-4 grid gap-4">
          {filtered.map((ep, i) => (
            <Reveal key={ep.slug} delay={Math.min(i, 6) * 60}>
              <EpisodeCard episode={ep} />
            </Reveal>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-ink/25 bg-white p-12 text-center">
              <p className="font-display text-xl font-bold text-ink">Keine Folgen gefunden</p>
              <p className="mt-2 text-ink/60">Versuch es mit einem anderen Suchbegriff oder Filter.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-4 py-2 text-sm font-bold transition-colors ${
        active
          ? 'border-grape bg-grape text-white'
          : 'border-ink/15 bg-white text-ink/70 hover:border-ink/40 hover:text-grape'
      }`}
    >
      {children}
    </button>
  )
}
