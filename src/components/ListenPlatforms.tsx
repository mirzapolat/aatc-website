import { PLATFORMS } from '../data/platforms'
import { ArrowRight } from './Icons'
import PlatformIcon from './PlatformIcon'

const featuredStyle: Record<string, string> = {
  Spotify: 'text-leaf',
  'Apple Podcasts': 'text-grape',
  YouTube: 'text-frosting',
}

export default function ListenPlatforms() {
  const featured = PLATFORMS.filter((p) => p.primary)
  const secondary = PLATFORMS.filter((p) => !p.primary)

  return (
    <div className="space-y-2.5">
      <div className="space-y-2.5">
        {featured.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-lg border border-white/70 bg-white/65 px-4 py-3.5 text-ink shadow-sm shadow-ink/5 backdrop-blur-md transition-colors hover:border-ink/20 hover:bg-white/85"
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink/[0.04] ${featuredStyle[p.name]}`}
            >
              <PlatformIcon name={p.name} className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold uppercase text-ink/40">Hören auf</span>
              <span className="block text-base font-extrabold leading-tight text-ink">{p.name}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-1 group-hover:text-grape" />
          </a>
        ))}
      </div>

      <details className="group rounded-lg border border-white/70 bg-white/55 shadow-sm shadow-ink/5 backdrop-blur-md">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-ink/65 transition-colors hover:bg-white/50 hover:text-ink">
          Weitere Plattformen
          <ArrowRight className="h-4 w-4 text-ink/30 transition-transform group-open:rotate-90" />
        </summary>
        <div className="grid gap-2 p-2 sm:grid-cols-2">
          {secondary.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group/link flex items-center gap-2 rounded-md bg-white/70 px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-white"
            >
              <PlatformIcon name={p.name} className="h-4 w-4 shrink-0 text-ink/45" />
              <span className="min-w-0 flex-1">{p.name}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink/25 transition-transform group-hover/link:translate-x-1 group-hover/link:text-grape" />
            </a>
          ))}
        </div>
      </details>
    </div>
  )
}
