import { TEAM, type TeamColor } from '../data/team'

const swatch: Record<TeamColor, string> = {
  grape: 'bg-grape text-white',
  leaf: 'bg-leaf text-white',
  frosting: 'bg-frosting text-ink',
  ink: 'bg-ink text-white',
}

export default function TeamGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact
          ? 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'
          : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
      }
    >
      {TEAM.map((member) => (
        <div
          key={member.name}
          className="group flex items-center gap-4 rounded-3xl border-2 border-ink bg-white p-4 shadow-pop-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop"
        >
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-ink font-display text-2xl font-bold transition-transform duration-150 group-hover:-rotate-6 ${swatch[member.color]}`}
          >
            {member.name[0]}
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-ink">{member.name}</p>
            <p className="text-sm leading-snug text-ink/60">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
