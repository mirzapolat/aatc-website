import { useMemo, useState } from 'react'
import { CATEGORIES } from '../data/episodes'
import EpisodeCard from '../components/EpisodeCard'
import ListenPlatforms from '../components/ListenPlatforms'
import Reveal from '../components/Reveal'
import { SectionHeading } from '../components/ui'
import { RadioIcon, SearchIcon } from '../components/Icons'
import { useEpisodes } from '../lib/useEpisodes'

export default function Podcast() {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState<string | null>(null)
  const { episodes, isLoading } = useEpisodes()

  const categories = useMemo(() => {
    const feedCategories = Array.from(new Set(episodes.flatMap((ep) => ep.categories))).filter(Boolean)
    return feedCategories.length ? feedCategories : [...CATEGORIES]
  }, [episodes])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return episodes.filter((ep) => {
      const matchesCat = !activeCat || ep.categories.includes(activeCat)
      const matchesQuery =
        !q ||
        ep.title.toLowerCase().includes(q) ||
        ep.excerpt.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        ep.categories.some((c) => c.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [episodes, query, activeCat])

  return (
    <>
      {/* ── Listen everywhere ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,#7f0097_0%,#f29024_46%,#5e8a29_100%)]" />
        <div
          aria-hidden
          className="absolute left-0 top-16 hidden h-72 w-28 rounded-r-lg bg-frosting-tint/70 lg:block"
        />
        <div
          aria-hidden
          className="absolute bottom-12 right-0 hidden h-56 w-24 rounded-l-lg bg-leaf-tint/80 lg:block"
        />
        <div className="container-prose relative grid grid-cols-1 items-center gap-10 py-14 md:py-18 lg:grid-cols-[minmax(0,0.92fr)_minmax(440px,1fr)] lg:py-20">
          <div className="animate-fade-up">
            <div aria-hidden className="mb-8 flex h-12 items-end gap-1.5 text-grape">
              {[26, 40, 18, 48, 32, 22, 42, 28, 36, 20, 44, 30].map((height, index) => (
                <span
                  key={index}
                  className="w-2 rounded-sm bg-current opacity-80"
                  style={{ height }}
                />
              ))}
            </div>
            <h1 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-normal text-ink sm:text-5xl lg:text-6xl">
              Überall, wo du Podcasts hörst
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70 sm:text-xl">
              ACE AROund the Cake gibt es auf allen gängigen Plattformen. Wähle einfach deine
              bevorzugte App.
            </p>
            <div className="mt-9 flex max-w-xl gap-4 border-l-4 border-frosting bg-white px-5 py-4 shadow-sm shadow-ink/5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-frosting sm:flex">
                <RadioIcon className="h-7 w-7" />
              </span>
              <span>
                <p className="text-sm font-bold uppercase text-frosting">Auch im Radio</p>
                <p className="mt-2 leading-relaxed text-ink/70">
                  In Kooperation mit <strong className="text-ink">RadaR – Radio Darmstadt</strong>{' '}
                  läuft jeden letzten Sonntag im Monat um 18 Uhr eine Folge zu einem A*-Thema.
                </p>
              </span>
            </div>
          </div>

          <div
            className="animate-fade-up"
            style={{ animationDelay: '0.15s' }}
          >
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
          {categories.map((cat) => (
            <FilterChip key={cat} active={activeCat === cat} onClick={() => setActiveCat(cat)}>
              {cat}
            </FilterChip>
          ))}
        </div>

        {/* Results */}
        <p className="mt-6 text-sm font-bold text-ink/50">
          {isLoading ? 'Aktualisiere Folgen...' : `${filtered.length} ${filtered.length === 1 ? 'Folge' : 'Folgen'}`}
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
