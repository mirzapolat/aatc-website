import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ForwardIcon,
  PauseIcon,
  PlayIcon,
  RewindIcon,
  VolumeIcon,
  VolumeOffIcon,
} from './Icons'

interface AudioPlayerProps {
  src: string
  title: string
  eyebrow?: string
}

const SKIP_SECONDS = 10

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0:00'

  const rounded = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(rounded / 3600)
  const minutes = Math.floor((rounded % 3600) / 60)
  const remainingSeconds = rounded % 60

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export default function AudioPlayer({ src, title, eyebrow = 'Jetzt anhören' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [volume, setVolume] = useState(0.85)
  const [isMuted, setIsMuted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0
  const effectiveVolume = isMuted ? 0 : volume

  const progressStyle = useMemo(
    () => ({
      background: `linear-gradient(to right, #f29024 ${progress}%, rgba(255, 253, 249, 0.32) ${progress}%)`,
    }),
    [progress],
  )

  const volumeStyle = useMemo(
    () => ({
      background: `linear-gradient(to right, #5e8a29 ${effectiveVolume * 100}%, rgba(25, 33, 76, 0.14) ${
        effectiveVolume * 100
      }%)`,
    }),
    [effectiveVolume],
  )

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || error) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setError('Die Audiodatei konnte nicht gestartet werden.')
      }
      return
    }

    audio.pause()
  }, [error])

  const seekTo = useCallback((value: number) => {
    const audio = audioRef.current
    if (!audio) return

    const nextTime = clamp(value, 0, audio.duration || 0)
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }, [])

  const skipBy = useCallback(
    (seconds: number) => {
      seekTo(currentTime + seconds)
    },
    [currentTime, seekTo],
  )

  const updateVolume = useCallback((value: number) => {
    const nextVolume = clamp(value, 0, 1)
    setVolume(nextVolume)
    setIsMuted(nextVolume === 0)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
    audio.muted = isMuted
  }, [isMuted, volume])

  useEffect(() => {
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(false)
    setIsReady(false)
    setError(null)
  }, [src])

  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-lg shadow-ink/5">
      <audio
        ref={audioRef}
        preload="metadata"
        src={src}
        onCanPlay={() => setIsReady(true)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setError('Die Audiodatei konnte nicht geladen werden.')}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration || 0)
          setCurrentTime(event.currentTarget.currentTime || 0)
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      />

      <div className="bg-ink px-5 py-5 text-cream sm:px-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            disabled={!isReady || Boolean(error)}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-frosting text-ink shadow-md shadow-black/20 transition-colors hover:bg-frosting-soft disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={isPlaying ? 'Pause' : 'Abspielen'}
          >
            {isPlaying ? <PauseIcon className="h-7 w-7" /> : <PlayIcon className="h-7 w-7" />}
          </button>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wide text-frosting">{eyebrow}</p>
            <p className="mt-1 truncate font-display text-xl font-bold text-cream">{title}</p>
            <p className="mt-1 text-sm text-cream/60">
              {error ? error : isReady ? 'Audio über den Acast-RSS-Feed' : 'Audio wird geladen...'}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={duration ? currentTime : 0}
            onChange={(event) => seekTo(Number(event.target.value))}
            className="audio-range audio-range-grape w-full"
            style={progressStyle}
            aria-label="Wiedergabeposition"
            disabled={!duration}
          />
          <div className="mt-2 flex items-center justify-between font-mono text-xs text-cream/65">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-cream-deep px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => skipBy(-SKIP_SECONDS)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-white/70 hover:text-grape"
            aria-label={`${SKIP_SECONDS} Sekunden zurück`}
          >
            <RewindIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => skipBy(SKIP_SECONDS)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-white/70 hover:text-grape"
            aria-label={`${SKIP_SECONDS} Sekunden vor`}
          >
            <ForwardIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsMuted((muted) => !muted)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-white text-ink transition-colors hover:border-ink/30 hover:text-leaf"
            aria-label={isMuted ? 'Ton einschalten' : 'Stummschalten'}
          >
            {isMuted ? <VolumeOffIcon className="h-5 w-5" /> : <VolumeIcon className="h-5 w-5" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={effectiveVolume}
            onChange={(event) => updateVolume(Number(event.target.value))}
            className="audio-range audio-range-leaf w-24 sm:w-32"
            style={volumeStyle}
            aria-label="Lautstärke"
          />
        </div>
      </div>
    </div>
  )
}
