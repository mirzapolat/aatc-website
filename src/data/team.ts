// Team members. `color` keys map to the brand palette and are used to tint
// each member's avatar placeholder so the team grid stays colorful & playful.

export type TeamColor = 'grape' | 'leaf' | 'frosting' | 'ink'

export interface TeamMember {
  name: string
  role: string
  color: TeamColor
}

export const TEAM: TeamMember[] = [
  { name: 'Franca', role: 'Kommunikation, Organisation & Folgenvorbereitung', color: 'grape' },
  { name: 'Lotta', role: 'Organisation, Koordination & Podcastbeiträge', color: 'leaf' },
  { name: 'Alan', role: 'Intersektionale Perspektiven, Sprache, queere & neurodiverse Themen', color: 'frosting' },
  { name: 'Samu', role: 'Schnitt, Musik & Tontechnik', color: 'grape' },
  { name: 'Clara', role: 'Transkripte, Bücher, Mathematik & aspec*-Themen', color: 'leaf' },
  { name: 'Lea', role: 'YouTube-Kanal & Transkripte', color: 'frosting' },
  { name: 'Paula', role: 'Schnitt, Film, Serien & Literatur', color: 'ink' },
  { name: 'Hannah', role: 'Recherche & queere/feministische Themen', color: 'grape' },
  { name: 'Merlin', role: 'Instagram, Teaser & kreative Gestaltung', color: 'leaf' },
  { name: 'Luka', role: 'Webseite & digitale Medien', color: 'frosting' },
  { name: 'Milena', role: 'Englische Übersetzung der Transkripte', color: 'ink' },
]
