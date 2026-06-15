import { useMemo, useState } from 'react'
import { EPISODES, CATEGORIES } from '../data/episodes'
import EpisodeCard from '../components/EpisodeCard'
import ListenPlatforms from '../components/ListenPlatforms'
import { SectionHeading, Blobs, Kicker, Squiggle, Drip } from '../components/ui'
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
      {/* Listen everywhere */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <Blobs />
        <div className="container-prose py-16 md:py-20">
          <Kicker color="frosting">Podcast hören</Kicker>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Überall, wo du{' '}
            <span className="relative inline-block text-grape">
              Podcasts
              <Squiggle className="absolute -bottom-1 left-0 h-3 w-full" />
            </span>{' '}
            hörst
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            ACE AROund the Cake gibt es auf allen gängigen Plattformen. Außerdem läuft jeden letzten
            Sonntag im Monat um 18 Uhr eine Folge bei <strong>RadaR – Radio Darmstadt</strong>.
          </p>
          <div className="mt-8">
            <ListenPlatforms />
          </div>
        </div>
      </section>

      {/* All episodes */}
      <Drip top="text-cream" bottom="bg-cream-deep" />
      <section className="bg-cream-deep">
        <div className="container-prose py-16 md:py-20">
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
                className="w-full rounded-full border-2 border-ink/15 bg-white py-3.5 pl-12 pr-4 font-semibold text-ink outline-none transition-all placeholder:font-normal placeholder:text-ink/40 focus:border-ink focus:shadow-pop-sm"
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
          <p className="mt-6 text-sm font-semibold text-ink/50">
            {filtered.length} {filtered.length === 1 ? 'Folge' : 'Folgen'}
          </p>
          <div className="mt-4 grid gap-5">
            {filtered.map((ep) => (
              <EpisodeCard key={ep.slug} episode={ep} />
            ))}
            {filtered.length === 0 && (
              <div className="rounded-3xl border-2 border-dashed border-ink/25 bg-white/60 p-12 text-center">
                <p className="font-display text-xl font-bold text-ink">Keine Folgen gefunden 🍰</p>
                <p className="mt-2 text-ink/60">
                  Versuch es mit einem anderen Suchbegriff oder Filter.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      <Drip top="text-cream-deep" bottom="bg-ink" />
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
      className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition-all ${
        active
          ? 'border-ink bg-grape text-white shadow-pop-sm'
          : 'border-ink/15 bg-white text-ink/70 hover:border-ink hover:text-grape'
      }`}
    >
      {children}
    </button>
  )
}
