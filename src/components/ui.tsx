import type { ReactNode } from 'react'

const colorMap = {
  grape: { tint: 'bg-grape-tint', text: 'text-grape', solid: 'bg-grape', border: 'border-grape' },
  leaf: { tint: 'bg-leaf-tint', text: 'text-leaf', solid: 'bg-leaf', border: 'border-leaf' },
  frosting: { tint: 'bg-frosting-tint', text: 'text-frosting', solid: 'bg-frosting', border: 'border-frosting' },
  ink: { tint: 'bg-ink/10', text: 'text-ink', solid: 'bg-ink', border: 'border-ink' },
} as const

export type AccentColor = keyof typeof colorMap
export { colorMap }

/**
 * Editorial section label: a small filled "sprinkle" dot + letter-spaced
 * uppercase text. Deliberately NOT a pill.
 */
export function Kicker({
  children,
  color = 'grape',
  center,
}: {
  children: ReactNode
  color?: AccentColor
  center?: boolean
}) {
  const c = colorMap[color]
  return (
    <span
      className={`flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.28em] ${c.text} ${
        center ? 'justify-center' : ''
      }`}
    >
      <span className={`h-2.5 w-2.5 rounded-full ${c.solid} ring-2 ring-ink`} />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  color = 'grape',
  center,
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  color?: AccentColor
  center?: boolean
}) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <div className={center ? 'mb-4 flex justify-center' : 'mb-4'}>
          <Kicker color={color}>{eyebrow}</Kicker>
        </div>
      )}
      <h2 className="text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-lg leading-relaxed text-ink/70">{subtitle}</p>}
    </div>
  )
}

/** Hand-drawn underline squiggle to accent a word. */
export function Squiggle({ className = '', color = 'text-frosting' }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      className={`${color} ${className}`}
    >
      <path
        d="M3 9C28 3 52 3 78 8s52 6 78 1 52-6 61-3"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Dripping-frosting divider between two sections. Self-contained: the wrapper
 * carries the *lower* section's background, and the SVG (filled with the
 * *upper* section's color via currentColor) drips down into it.
 *
 *   <section className="bg-cream">…</section>
 *   <Drip top="text-cream" bottom="bg-ink" />
 *   <section className="bg-ink">…</section>
 */
const DRIPS = [
  { cx: 1130, hw: 36, d: 42 },
  { cx: 1015, hw: 28, d: 24 },
  { cx: 885, hw: 44, d: 54 },
  { cx: 748, hw: 32, d: 32 },
  { cx: 612, hw: 40, d: 46 },
  { cx: 470, hw: 26, d: 22 },
  { cx: 338, hw: 46, d: 52 },
  { cx: 198, hw: 32, d: 34 },
  { cx: 74, hw: 28, d: 26 },
].sort((a, b) => b.cx - a.cx)

const W = 1200
const BASE = 10
function buildDripPath() {
  let p = `M0,0 H${W} V${BASE}`
  for (const { cx, hw, d } of DRIPS) {
    p += ` L${cx + hw},${BASE}`
    p += ` C${cx + hw},${BASE + d * 0.55} ${cx + hw * 0.55},${BASE + d} ${cx},${BASE + d}`
    p += ` C${cx - hw * 0.55},${BASE + d} ${cx - hw},${BASE + d * 0.55} ${cx - hw},${BASE}`
  }
  p += ` L0,${BASE} Z`
  return p
}
const DRIP_PATH = buildDripPath()

export function Drip({
  top = 'text-cream',
  bottom = 'bg-ink',
  className = '',
}: {
  top?: string
  bottom?: string
  className?: string
}) {
  return (
    <div aria-hidden className={`pointer-events-none leading-[0] ${bottom} ${className}`}>
      <svg
        viewBox="0 0 1200 70"
        preserveAspectRatio="none"
        className={`block h-[30px] w-full sm:h-[42px] ${top}`}
      >
        <path d={DRIP_PATH} fill="currentColor" />
      </svg>
    </div>
  )
}

/** Soft decorative background glows that echo the logo's palette. */
export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-grape/15 blur-3xl" />
      <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-frosting/20 blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-leaf/15 blur-3xl" />
    </div>
  )
}

/** Small category tag (used on cards, never for headings). */
export function Pill({ children, color = 'grape' }: { children: ReactNode; color?: AccentColor }) {
  const c = colorMap[color]
  return <span className={`tag ${c.tint} ${c.text} border-current/20`}>{children}</span>
}
