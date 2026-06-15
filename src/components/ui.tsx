import type { ReactNode } from 'react'

const colorMap = {
  grape: { tint: 'bg-grape-tint', text: 'text-grape', solid: 'bg-grape', border: 'border-grape' },
  leaf: { tint: 'bg-leaf-tint', text: 'text-leaf', solid: 'bg-leaf', border: 'border-leaf' },
  frosting: { tint: 'bg-frosting-tint', text: 'text-frosting', solid: 'bg-frosting', border: 'border-frosting' },
  ink: { tint: 'bg-ink/10', text: 'text-ink', solid: 'bg-ink', border: 'border-ink' },
} as const

export type AccentColor = keyof typeof colorMap
export { colorMap }

/** Quiet editorial section label: a small accent dot + letter-spaced uppercase. */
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
      className={`flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.22em] ${c.text} ${
        center ? 'justify-center' : ''
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${c.solid}`} />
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
      <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-ink/70">{subtitle}</p>}
    </div>
  )
}

/** Small category tag (used on cards, never for headings). */
export function Pill({ children, color = 'grape' }: { children: ReactNode; color?: AccentColor }) {
  const c = colorMap[color]
  return <span className={`tag ${c.tint} ${c.text}`}>{children}</span>
}
