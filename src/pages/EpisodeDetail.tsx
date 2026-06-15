import DOMPurify from 'dompurify'
import { Link, useParams } from 'react-router-dom'
import AudioPlayer from '../components/AudioPlayer'
import FloatingBoxes from '../components/FloatingBoxes'
import { Pill } from '../components/ui'
import { ArrowRight } from '../components/Icons'
import { useEpisodes } from '../lib/useEpisodes'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function EpisodeDetail() {
  const { slug } = useParams()
  const { episodes, isLoading } = useEpisodes()
  const episode = slug ? episodes.find((item) => item.slug === slug) : undefined

  if (!episode) {
    if (isLoading) {
      return (
        <div className="container-prose py-24 text-center">
          <h1 className="font-display text-3xl font-bold text-ink">Folge wird geladen</h1>
          <p className="mt-3 text-ink/60">Die aktuellen Episoden werden gerade von Acast geholt.</p>
        </div>
      )
    }

    return (
      <div className="container-prose py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Folge nicht gefunden</h1>
        <Link to="/podcast" className="btn-primary mt-6">
          Zur Podcast-Übersicht
        </Link>
      </div>
    )
  }

  const index = episodes.findIndex((e) => e.slug === episode.slug)
  const prev = episodes[index + 1]
  const next = episodes[index - 1]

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
          {episode.audioUrl ? (
            <AudioPlayer
              src={episode.audioUrl}
              title={episode.title}
              eyebrow={`Folge ${episode.number}`}
            />
          ) : (
            <div className="rounded-xl border border-ink/10 bg-white p-6">
              <p className="text-sm font-bold text-ink/55">Jetzt anhören</p>
              <p className="font-display text-lg font-bold text-ink">Folge {episode.number}</p>
              <p className="mt-4 text-ink/60">Für diese Folge ist im RSS-Feed keine Audiodatei hinterlegt.</p>
            </div>
          )}

          {/* Description */}
          <section>
            <h2 className="font-display text-2xl font-bold text-ink">Über diese Folge</h2>
            {episode.descriptionHtml ? (
              <HtmlBlock html={episode.descriptionHtml} className="mt-4 text-lg text-ink/75" />
            ) : (
              <p className="mt-4 text-lg leading-relaxed text-ink/75">{episode.description}</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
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

          <Section title="Shownotes">
            {episode.shownotesHtml ? (
              <HtmlBlock html={episode.shownotesHtml} compact />
            ) : (
              <p className="text-ink/60">
                Links, Quellen und Erwähnungen aus dieser Folge werden hier ergänzt.
              </p>
            )}
          </Section>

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

function HtmlBlock({
  html,
  className = '',
  compact = false,
}: {
  html: string
  className?: string
  compact?: boolean
}) {
  return (
    <div
      className={`prose-content ${compact ? 'prose-content-compact text-sm text-ink/70' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
    />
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
