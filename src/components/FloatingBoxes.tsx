/**
 * Purely decorative floating accent boxes. Drop inside any `relative
 * overflow-hidden` section; keep real content above with `relative z-10`.
 * Each shape drifts on its own loop (disabled under reduced-motion).
 *
 * `tone` picks the palette so the boxes read against either the cream/white
 * sections (`light`) or the dark navy strips (`dark`).
 */
type Tone = 'light' | 'dark'

const SHAPES: Record<Tone, string[]> = {
  light: ['bg-grape-tint', 'bg-leaf-tint', 'bg-frosting-tint', 'border-2 border-grape/20', 'bg-frosting/15'],
  dark: ['bg-white/5', 'bg-frosting/15', 'bg-grape-soft/20', 'border-2 border-white/10', 'bg-leaf-soft/15'],
}

export default function FloatingBoxes({ tone = 'light' }: { tone?: Tone }) {
  const s = SHAPES[tone]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`animate-float absolute -left-6 top-10 h-16 w-16 rounded-2xl sm:h-24 sm:w-24 ${s[0]}`}
      />
      <div
        className={`animate-float-rev absolute right-6 top-16 h-10 w-10 rounded-xl sm:h-16 sm:w-16 ${s[1]}`}
        style={{ animationDelay: '-2.5s' }}
      />
      <div
        className={`animate-float-slow absolute -right-8 bottom-16 h-20 w-20 rounded-3xl sm:h-28 sm:w-28 ${s[2]}`}
        style={{ animationDelay: '-1.2s' }}
      />
      <div
        className={`animate-float absolute bottom-10 left-8 h-12 w-12 rounded-2xl sm:h-20 sm:w-20 ${s[3]}`}
        style={{ animationDelay: '-3.8s' }}
      />
      <div
        className={`animate-float-rev absolute left-1/2 top-6 hidden h-8 w-8 rounded-lg sm:block ${s[4]}`}
        style={{ animationDelay: '-1.8s' }}
      />
    </div>
  )
}
