import { useState } from 'react'
import { PLATFORMS } from '../data/platforms'
import { ArrowRight, ChevronDown } from './Icons'

export default function ListenPlatforms() {
  const [showAll, setShowAll] = useState(false)
  const primary = PLATFORMS.filter((p) => p.primary)
  const rest = PLATFORMS.filter((p) => !p.primary)

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {primary.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-3xl border-2 border-ink bg-white p-5 shadow-pop transition-all duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-pop-lg"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink font-display text-xl font-bold ${p.tile}`}
            >
              {p.name[0]}
            </span>
            <span className="flex-1">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink/40">
                Hören auf
              </span>
              <span className="font-display text-lg font-bold text-ink">{p.name}</span>
            </span>
            <ArrowRight className="h-5 w-5 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-grape" />
          </a>
        ))}
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="btn-ghost px-5 py-2.5 text-sm"
        >
          {showAll ? 'Weniger anzeigen' : 'Alle Plattformen anzeigen'}
          <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
        </button>

        {showAll && (
          <div className="mt-4 flex flex-wrap gap-3">
            {rest.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-4 py-2.5 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-pop-sm"
              >
                <span className={`h-3 w-3 rounded-full border border-ink ${p.tile}`} />
                {p.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
