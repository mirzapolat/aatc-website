import { useEffect, useState } from 'react'
import { PLATFORMS } from '../data/platforms'
import { PlayIcon, ArrowRight, CloseIcon } from './Icons'

const dot: Record<string, string> = {
  Spotify: 'bg-leaf',
  'Apple Podcasts': 'bg-grape',
  YouTube: 'bg-frosting',
  Deezer: 'bg-ink',
  Overcast: 'bg-frosting-soft',
  'Podcast Addict': 'bg-leaf-soft',
  TuneIn: 'bg-grape-soft',
}

// The two platforms surfaced as big buttons; everything else lives in the popup.
const FEATURED = ['Spotify', 'Apple Podcasts']

const featuredStyle: Record<string, string> = {
  Spotify: 'bg-leaf hover:bg-leaf-soft',
  'Apple Podcasts': 'bg-grape hover:bg-grape-soft',
}

export default function ListenPlatforms() {
  const [open, setOpen] = useState(false)
  const featured = FEATURED.map((name) => PLATFORMS.find((p) => p.name === name)!).filter(Boolean)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {featured.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className={`group flex aspect-square flex-col justify-between rounded-2xl p-5 text-white transition-transform duration-150 hover:-translate-y-1 ${featuredStyle[p.name]}`}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
              <PlayIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider text-white/70">
                Hören auf
              </span>
              <span className="font-display text-xl font-bold leading-tight">{p.name}</span>
            </span>
          </a>
        ))}
      </div>

      <button type="button" onClick={() => setOpen(true)} className="btn-ghost mt-3 w-full">
        Alle {PLATFORMS.length} Plattformen
        <ArrowRight className="h-5 w-5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Alle Plattformen"
        >
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-ink/10 bg-cream p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-ink">Wo möchtest du hören?</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Schließen"
                className="rounded-lg p-1.5 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-5 space-y-2">
              {PLATFORMS.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-lg border border-ink/10 bg-white px-4 py-3 transition-colors hover:border-ink/30 hover:bg-cream-deep"
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${dot[p.name] ?? 'bg-ink'}`} />
                    <span className="flex-1 font-bold text-ink">{p.name}</span>
                    <ArrowRight className="h-4 w-4 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-grape" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
