import { Link, useParams } from 'react-router-dom'
import { getEpisodeBySlug, EPISODES } from '../data/episodes'
import { PLATFORMS } from '../data/platforms'
import FloatingBoxes from '../components/FloatingBoxes'
import { Pill } from '../components/ui'
import { ArrowRight, PlayIcon } from '../components/Icons'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function EpisodeDetail() {
  const { slug } = useParams()
  const episode = slug ? getEpisodeBySlug(slug) : undefined

  if (!episode) {
    return (
      <div className="container-prose py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Folge nicht gefunden</h1>
        <Link to="/podcast" className="btn-primary mt-6">
          Zur Podcast-Übersicht
        </Link>
      </div>
    )
  }

  const index = EPISODES.findIndex((e) => e.slug === episode.slug)
  const prev = EPISODES[index + 1]
  const next = EPISODES[index - 1]

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-ink/10 bg-cream-deep">
        <FloatingBoxes />
        <div className="container-prose relative z-10 animate-fade-up py-12 md:py-16">
          <Link to="/podcast" className="text-sm font-bold text-grape hover:underline">
            ← Alle Folgen
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-ink/50">
            <span className="rounded-md bg-grape px-2.5 py-1 text-white">Folge {episode.number}</span>
            <span>{formatDate(episode.date)}</span>
            {episode.duration && (
              <>
                <span className="text-ink/25">•</span>
                <span>{episode.duration}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {episode.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {episode.categories.map((cat) => (
              <Pill key={cat} color="leaf">
                {cat}
              </Pill>
            ))}
          </div>
        </div>
      </header>

      <div className="container-prose grid grid-cols-1 gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
        {/* Main column */}
        <div className="space-y-10">
          {/* Player placeholder */}
          <div className="rounded-xl border border-ink/10 bg-white p-6">
            <div className="flex items-center gap-4">
              <button className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-grape text-white transition-colors hover:bg-grape-soft">
                <PlayIcon className="h-6 w-6" />
              </button>
              <div className="flex-1">
                <p className="text-sm font-bold text-ink/55">Jetzt anhören</p>
                <p className="font-display text-lg font-bold text-ink">Folge {episode.number}</p>
              </div>
            </div>
            <div className="mt-5 h-1.5 w-full rounded-full bg-ink/10">
              <div className="h-full w-1/4 rounded-full bg-grape" />
            </div>
            <p className="mt-3 text-xs text-ink/50">Audio wird über den Acast-RSS-Feed eingebunden.</p>
          </div>

          {/* Description */}
          <section>
            <h2 className="font-display text-2xl font-bold text-ink">Über diese Folge</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">{episode.description}</p>
          </section>

          <Section title="Shownotes">
            <p className="text-ink/60">
              Links, Quellen und Erwähnungen aus dieser Folge werden hier ergänzt.
            </p>
          </Section>

          <Section title="Kapitel">
            <p className="text-ink/60">
              Kapitelmarken folgen – sie helfen, gezielt zu einzelnen Abschnitten zu springen.
            </p>
          </Section>

          <Section title="Transkript">
            <p className="text-ink/60">
              Zu dieser Folge ist ein Transkript auf Deutsch und Englisch geplant. Sobald es
              verfügbar ist, findest du es hier.
            </p>
          </Section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {episode.hosts.length > 0 && (
            <div className="rounded-xl border border-ink/10 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-ink">Mitwirkende</h3>
              <ul className="mt-3 space-y-1 text-ink/70">
                {episode.hosts.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {episode.contentNotes && (
            <div className="rounded-xl border border-frosting/40 bg-frosting-tint p-6">
              <h3 className="font-display text-lg font-bold text-ink">Content Notes</h3>
              <ul className="mt-3 list-inside list-disc space-y-1 text-ink/75">
                {episode.contentNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-xl border border-ink/10 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-ink">Hören auf</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {PLATFORMS.filter((p) => p.primary).map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-ink/15 px-3 py-1.5 text-sm font-bold text-ink transition-colors hover:border-ink/40 hover:text-grape"
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Prev / next */}
      <nav className="container-prose grid grid-cols-1 gap-4 border-t border-ink/10 py-10 sm:grid-cols-2">
        {prev ? (
          <Link
            to={`/podcast/${prev.slug}`}
            className="group rounded-xl border border-ink/10 bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-ink/40">Vorherige</span>
            <p className="font-display font-bold text-ink group-hover:text-grape">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/podcast/${next.slug}`}
            className="group rounded-xl border border-ink/10 bg-white p-5 text-right transition-all duration-200 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5"
          >
            <span className="flex items-center justify-end gap-1 text-xs font-bold uppercase tracking-wider text-ink/40">
              Nächste <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="font-display font-bold text-ink group-hover:text-grape">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-dashed border-ink/20 bg-white p-6">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}
