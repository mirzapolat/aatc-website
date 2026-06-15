import { useEffect, useMemo, useState } from 'react'
import { fetchPosts } from '../lib/ghost'
import type { BlogPost } from '../data/posts'
import { BLOG_TAGS } from '../data/posts'
import PostCard from '../components/PostCard'
import Reveal from '../components/Reveal'
import FloatingBoxes from '../components/FloatingBoxes'
import { Kicker } from '../components/ui'
import { SearchIcon, GridIcon, ListIcon, ChevronLeft, ChevronRight } from '../components/Icons'

type View = 'list' | 'grid'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [view, setView] = useState<View>('list')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let active = true
    fetchPosts().then((p) => {
      if (active) {
        setPosts(p)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesTag = !activeTag || post.tags.includes(activeTag)
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      return matchesTag && matchesQuery
    })
  }, [posts, query, activeTag])

  // Reset to first page whenever the filters or view change.
  useEffect(() => {
    setPage(1)
  }, [query, activeTag, view])

  const pageSize = view === 'list' ? 4 : 6
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, totalPages)
  const paged = filtered.slice((current - 1) * pageSize, current * pageSize)

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <FloatingBoxes />
        <div className="container-prose relative z-10 animate-fade-up py-16 md:py-20">
          <Kicker color="grape">Blog</Kicker>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Lesestoff rund ums a*Spektrum
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            Artikel, Hintergründe und Geschichten aus der Community – ergänzend zum Podcast.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-20 z-30 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
        <div className="container-prose py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Artikel durchsuchen…"
                className="w-full rounded-lg border border-ink/15 bg-white py-2.5 pl-12 pr-4 font-semibold text-ink outline-none transition-colors placeholder:font-normal placeholder:text-ink/40 focus:border-grape"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Tag select-style chips (scrollable on small screens) */}
              <div className="-mx-1 flex flex-1 gap-2 overflow-x-auto px-1 py-1 lg:flex-none">
                <FilterChip active={activeTag === null} onClick={() => setActiveTag(null)}>
                  Alle
                </FilterChip>
                {BLOG_TAGS.map((tag) => (
                  <FilterChip key={tag} active={activeTag === tag} onClick={() => setActiveTag(tag)}>
                    {tag}
                  </FilterChip>
                ))}
              </div>

              {/* View toggle */}
              <div className="flex shrink-0 rounded-lg border border-ink/15 bg-white p-1">
                <ViewButton active={view === 'list'} onClick={() => setView('list')} label="Liste">
                  <ListIcon className="h-5 w-5" />
                </ViewButton>
                <ViewButton active={view === 'grid'} onClick={() => setView('grid')} label="Raster">
                  <GridIcon className="h-5 w-5" />
                </ViewButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-deep">
        <div className="container-prose py-16">
          {loading ? (
            <div className={view === 'grid' ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-5'}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-44 animate-pulse rounded-xl border border-ink/10 bg-white" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-ink/25 bg-white p-12 text-center">
              <p className="font-display text-xl font-bold text-ink">Keine Artikel gefunden</p>
              <p className="mt-2 text-ink/60">Versuch es mit einem anderen Suchbegriff.</p>
            </div>
          ) : (
            <>
              <p className="mb-8 text-sm font-bold text-ink/50">
                {filtered.length} {filtered.length === 1 ? 'Artikel' : 'Artikel'}
              </p>

              {view === 'grid' ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {paged.map((post, i) => (
                    <Reveal key={post.slug} delay={(i % 3) * 80} className="h-full">
                      <PostCard post={post} view="grid" />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  {paged.map((post, i) => (
                    <Reveal key={post.slug} delay={(i % 4) * 70}>
                      <PostCard post={post} view="list" />
                    </Reveal>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <Pagination page={current} totalPages={totalPages} onChange={setPage} />
              )}
            </>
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
      className={`shrink-0 rounded-lg border px-3.5 py-2 text-sm font-bold transition-colors ${
        active
          ? 'border-grape bg-grape text-white'
          : 'border-ink/15 bg-white text-ink/70 hover:border-ink/40 hover:text-grape'
      }`}
    >
      {children}
    </button>
  )
}

function ViewButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean
  onClick: () => void
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
        active ? 'bg-grape text-white' : 'text-ink/50 hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number
  totalPages: number
  onChange: (p: number) => void
}) {
  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Seiten">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Vorherige Seite"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink transition-colors hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page}
          className={`h-10 min-w-10 rounded-lg border px-3 font-bold transition-colors ${
            n === page
              ? 'border-grape bg-grape text-white'
              : 'border-ink/15 bg-white text-ink hover:border-ink/40'
          }`}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Nächste Seite"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink transition-colors hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  )
}
