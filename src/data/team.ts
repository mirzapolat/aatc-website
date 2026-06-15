// Team members with pronouns, role and a short bio. `accent` maps to a brand
// color used as a subtle top border on the team cards.

export type TeamColor = 'grape' | 'leaf' | 'frosting' | 'ink'

export interface TeamMember {
  name: string
  pronouns: string
  role: string
  bio: string
  accent: TeamColor
}

export const TEAM: TeamMember[] = [
  {
    name: 'Franca',
    pronouns: 'sie/ihr',
    role: 'Kommunikation & Organisation',
    bio: 'Liebt Sprachen, ist viel unterwegs und sportlich. Engagiert sich bei SCHLAU Darmstadt für queere Bildungsarbeit, studiert Lehramt (Französisch & Politik) sowie Friedens- und Konfliktforschung und beschäftigt sich mit intersektionalem Feminismus. Im Team kümmert sie sich um die Kommunikation und bereitet neue Folgen vor.',
    accent: 'grape',
  },
  {
    name: 'Lotta',
    pronouns: 'en/they',
    role: 'Organisation & Koordination',
    bio: 'Hört viel klassische Minimalmusic, spielt Gitarre, Kontrabass und Klavier und trägt immer bunte Socken. Studiert Vergleichende Sprachwissenschaft und Gender Studies und bringt bewusst A*Perspektiven ein. Koordiniert gemeinsam mit Franca die Projekte und spricht regelmäßig in den Folgen.',
    accent: 'leaf',
  },
  {
    name: 'Alan',
    pronouns: 'er/ihm',
    role: 'Intersektionale Perspektiven & Sprache',
    bio: 'Studiert Vergleichende Sprachwissenschaft und Klassische Philologie, liebt Reptilien und ist in Tolkien-Fangruppen aktiv. Als trans* und autistische Person bringt er verschiedene intersektionale Perspektiven in den Podcast ein.',
    accent: 'frosting',
  },
  {
    name: 'Samu',
    pronouns: 'sier/dey',
    role: 'Schnitt & Tontechnik',
    bio: 'Macht leidenschaftlich gern Musik – singen, Keyboard, Gitarre – und studiert Kulturwissenschaften. Mit einer großen Leidenschaft für Medien- und Veranstaltungstechnik kümmert sier sich um den Schnitt der Folgen.',
    accent: 'grape',
  },
  {
    name: 'Clara',
    pronouns: 'sie/ihr',
    role: 'Transkripte',
    bio: 'Studiert Mathematik, liest leidenschaftlich gern und war lange in der Jury des Deutschen Jugendliteraturpreises. Spricht Deutsch, Englisch und Französisch und redet gern über Mathe, Bücher und aspec*-Themen. Zuständig für die Transkripte.',
    accent: 'leaf',
  },
  {
    name: 'Lea',
    pronouns: 'sie/ihr',
    role: 'YouTube & Transkripte',
    bio: 'Spielt Cello in zwei Orchestern, lernt Klavier und mehrere Sprachen. Bei ACE AROund the Cake betreut sie den YouTube-Kanal und arbeitet an den Transkripten mit.',
    accent: 'frosting',
  },
  {
    name: 'Paula',
    pronouns: 'sie/they',
    role: 'Schnitt',
    bio: 'Leseratte und großer Film- und Serien-Fan, studiert Film und arbeitet in einem kleinen Buchladen. Spielt Klavier und Cello und entdeckt immer wieder neue Handarbeitstechniken. Beim Podcast zuständig für den Schnitt.',
    accent: 'ink',
  },
  {
    name: 'Hannah',
    pronouns: 'sie/ihr',
    role: 'Recherche',
    bio: 'Liebt kreativ-künstlerische Ausdrucksformen – Malen, Tanzen, Comedy. Beschäftigt sich mit Klima- und Umweltthemen sowie queer-feministischer Literatur und kritischer Theorie. Wirkt seit 2024 vor allem in der Recherche mit und spricht auch in Folgen.',
    accent: 'grape',
  },
  {
    name: 'Merlin',
    pronouns: 'alle außer sie/ihr',
    role: 'Instagram & kreative Gestaltung',
    bio: 'Studiert Angewandte Mathematik, hat zuvor Illustration studiert und zeichnet als Urban Sketcher. Spielt Brett- und Rollenspiele und tanzt. Betreut den Instagram-Account und gestaltet die Teaser am Anfang der Folgen.',
    accent: 'leaf',
  },
  {
    name: 'Luka',
    pronouns: 'er/they',
    role: 'Webseite & digitale Medien',
    bio: 'Interessiert an Musik und kreativen Sachen, spielt Cello und reist gern mit dem Zug. Arbeitet im Bereich Digitale Medien und Geoinformationssysteme und betreut die Webseite des Podcasts.',
    accent: 'frosting',
  },
  {
    name: 'Milena',
    pronouns: 'sie/ihr',
    role: 'Englische Übersetzung',
    bio: 'Singt gern im Chor, häkelt und schreibt auf Französisch, Englisch und Deutsch. Beschäftigt sich seit 2020 mit a*spec-Themen und übersetzt die Transkripte ins Englische.',
    accent: 'ink',
  },
]
