import { Link } from 'react-router-dom'
import type { Episode } from '../data/episodes'
import { ArrowRight } from './Icons'
import { Pill } from './ui'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <Link
      to={`/podcast/${episode.slug}`}
      className="group flex flex-col gap-5 rounded-xl border border-ink/10 bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-grape-tint text-grape transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
        <span className="text-[0.6rem] font-bold uppercase tracking-wider opacity-70">Folge</span>
        <span className="font-display text-2xl font-bold leading-none">{episode.number}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-ink/45">
          <span>{formatDate(episode.date)}</span>
          {episode.duration && (
            <>
              <span className="text-ink/25">•</span>
              <span>{episode.duration}</span>
            </>
          )}
        </div>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-grape">
          {episode.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/65">{episode.excerpt}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {episode.categories.slice(0, 3).map((cat) => (
            <Pill key={cat} color="leaf">
              {cat}
            </Pill>
          ))}
        </div>
      </div>

      <ArrowRight className="hidden h-5 w-5 shrink-0 self-center text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-grape sm:block" />
    </Link>
  )
}
