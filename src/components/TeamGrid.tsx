import { TEAM, type TeamColor } from '../data/team'
import Reveal from './Reveal'

const accentBar: Record<TeamColor, string> = {
  grape: 'bg-grape',
  leaf: 'bg-leaf',
  frosting: 'bg-frosting',
  ink: 'bg-ink',
}

const roleText: Record<TeamColor, string> = {
  grape: 'text-grape',
  leaf: 'text-leaf',
  frosting: 'text-frosting',
  ink: 'text-ink',
}

export default function TeamGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {TEAM.map((member, i) => (
        <Reveal key={member.name} delay={(i % 2) * 80} className="h-full">
          <article className="group flex h-full overflow-hidden rounded-xl border border-ink/10 bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5">
            <span
              className={`w-1.5 shrink-0 transition-all duration-200 group-hover:w-2.5 ${accentBar[member.accent]}`}
              aria-hidden
            />
            <div className="p-6">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="font-display text-xl font-bold text-ink">{member.name}</h3>
                <span className="text-sm font-semibold text-ink/45">{member.pronouns}</span>
              </div>
              <p className={`mt-1 text-sm font-bold uppercase tracking-wide ${roleText[member.accent]}`}>
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{member.bio}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
