import { useEffect, useState } from 'react'
import { SOCIAL } from '../data/site'
import { ArrowRight, CloseIcon, DiscordIcon } from './Icons'

interface DiscordNoticeProps {
  children: React.ReactNode
  className: string
  label?: string
}

export default function DiscordNotice({
  children,
  className,
  label = 'Discord-Hinweis öffnen',
}: DiscordNoticeProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={label} className={className}>
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="discord-notice-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Discord-Hinweis schließen"
          />
          <div className="relative z-10 w-full max-w-md rounded-xl border border-ink/10 bg-cream p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-grape-tint text-grape">
                <DiscordIcon className="h-6 w-6" />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
                aria-label="Schließen"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <h2 id="discord-notice-title" className="mt-5 font-display text-2xl font-bold text-ink">
              Discord-Channel finden
            </h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              ACE AROund the Cake hat keinen eigenen Discord-Server. Der Channel liegt auf dem
              aspec* German Discord-Server.
            </p>
            <p className="mt-3 rounded-lg border border-grape/20 bg-white px-4 py-3 font-bold text-ink">
              Der Channel heißt <span className="text-grape">#ace-around-the-cake</span>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              Falls der Einladungslink nicht funktioniert, findest du den Server über{' '}
              <a
                href={SOCIAL.discord.supportUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-grape underline"
              >
                aspecgerman.de
              </a>
              .
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={SOCIAL.discord.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex-1"
              >
                Discord öffnen
                <ArrowRight className="h-5 w-5" />
              </a>
              <button type="button" onClick={() => setOpen(false)} className="btn-ghost flex-1">
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
