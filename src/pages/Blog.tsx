import { useEffect, useMemo, useState } from 'react'
import { fetchPosts } from '../lib/ghost'
import type { BlogPost } from '../data/posts'
import { BLOG_TAGS } from '../data/posts'
import PostCard from '../components/PostCard'
import { SectionHeading, Blobs, Kicker, Squiggle, Drip } from '../components/ui'
import { SearchIcon } from '../components/Icons'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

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

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-dots" aria-hidden />
        <Blobs />
        <div className="container-prose py-16 md:py-20">
          <Kicker color="grape">Blog</Kicker>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Lesestoff rund ums{' '}
            <span className="relative inline-block text-grape">
              a*Spektrum
              <Squiggle className="absolute -bottom-1 left-0 h-3 w-full" />
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Artikel, Hintergründe und Geschichten aus der Community – ergänzend zum Podcast.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Artikel durchsuchen…"
                className="w-full rounded-full border-2 border-ink/15 bg-white py-3.5 pl-12 pr-4 font-semibold text-ink outline-none transition-all placeholder:font-normal placeholder:text-ink/40 focus:border-ink focus:shadow-pop-sm"
              />
            </div>
          </div>

          {/* Tag filters */}
          <div className="mt-5 flex flex-wrap gap-2">
            <FilterChip active={activeTag === null} onClick={() => setActiveTag(null)}>
              Alle
            </FilterChip>
            {BLOG_TAGS.map((tag) => (
              <FilterChip key={tag} active={activeTag === tag} onClick={() => setActiveTag(tag)}>
                {tag}
              </FilterChip>
            ))}
          </div>
        </div>
      </section>

      <Drip top="text-cream" bottom="bg-cream-deep" />
      <section className="bg-cream-deep">
        <div className="container-prose py-16 md:py-20">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-[1.75rem] border-2 border-ink/10 bg-white/70" />
              ))}
            </div>
          ) : (
            <>
              <SectionHeading
                title={`${filtered.length} ${filtered.length === 1 ? 'Artikel' : 'Artikel'}`}
                color="frosting"
              />
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="mt-8 rounded-3xl border-2 border-dashed border-ink/25 bg-white/60 p-12 text-center">
                  <p className="font-display text-xl font-bold text-ink">Keine Artikel gefunden 🍰</p>
                  <p className="mt-2 text-ink/60">Versuch es mit einem anderen Suchbegriff.</p>
                </div>
              )}
            </>
          )}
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
