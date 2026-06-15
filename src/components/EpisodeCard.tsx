import { Link } from 'react-router-dom'
import type { Episode } from '../data/episodes'
import { PlayIcon, ArrowRight } from './Icons'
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
      className="group flex flex-col gap-5 rounded-3xl border-2 border-ink/10 bg-white p-5 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-ink hover:shadow-pop sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-ink bg-grape-tint text-grape transition-colors group-hover:bg-grape group-hover:text-white">
        <span className="text-[0.6rem] font-extrabold uppercase tracking-wider opacity-70">Folge</span>
        <span className="font-display text-2xl font-bold leading-none">{episode.number}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-ink/50">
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

      <div className="hidden shrink-0 items-center gap-2 self-center sm:flex">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-frosting text-ink transition-transform group-hover:scale-110">
          <PlayIcon className="h-4 w-4" />
        </span>
        <ArrowRight className="h-5 w-5 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-grape" />
      </div>
    </Link>
  )
}
