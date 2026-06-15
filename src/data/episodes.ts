// Mock episode data sourced from inhalte.md. In production these are replaced
// by entries parsed from the Acast RSS feed (see src/lib/podcast.ts) — the
// shape below matches what `parseEpisodesFromRss` returns.

export interface Episode {
  number: number
  slug: string
  title: string
  date: string // ISO date
  duration?: string
  categories: string[]
  excerpt: string
  description: string
  descriptionHtml?: string
  shownotesHtml?: string
  chaptersHtml?: string
  transcriptHtml?: string
  transcriptUrl?: string
  hosts: string[]
  contentNotes?: string[]
  audioUrl?: string
}

export const CATEGORIES = [
  'Asexualität',
  'Aromantik',
  'Feminismus',
  'Medizin',
  'Medien',
  'Beziehungen',
  'Community',
  'Buch-Talk',
  'Musik',
] as const

export const EPISODES: Episode[] = [
  {
    number: 34,
    slug: '34-die-groesste-erfuellung-sonja-weichand',
    title: 'Die größte Erfüllung: Buchtalk mit Sonja Weichand',
    date: '2026-03-27',
    duration: '58 Min.',
    categories: ['Buch-Talk', 'Asexualität', 'Community'],
    excerpt:
      'Samu spricht mit Sonja Weichand über ihren Roman „Die größte Erfüllung“ – über Asexualität, Selbstannahme und Repräsentation.',
    description:
      'In dieser Folge spricht Samu mit Sonja Weichand über ihren Roman „Die größte Erfüllung“. Im Mittelpunkt stehen Asexualität, Selbstannahme, Community und die Frage, für wen solche Geschichten eigentlich geschrieben werden. Ein Gespräch über das Schreiben, über Sichtbarkeit in der Literatur und über die Kraft, sich selbst in einer Geschichte wiederzufinden.',
    hosts: ['Samu'],
    contentNotes: ['Erwähnung von Allonormativität', 'Diskriminierungserfahrungen'],
  },
  {
    number: 33,
    slug: '33-kein-bock-club-maria-popov',
    title: 'Willkommen im Kein-Bock-Club: Buch-Talk mit Maria Popov',
    date: '2026-03-27',
    duration: '1 Std. 04 Min.',
    categories: ['Buch-Talk', 'Feminismus', 'Beziehungen'],
    excerpt:
      'Feministische Perspektiven auf Sexualität, Allonormativität und gesellschaftliche Erwartungen rund um „Kein Bock Club“.',
    description:
      'Eine Folge über Feminismus, gesellschaftliche Erwartungen an Sexualität, Allonormativität und das Buch „Kein Bock Club“ von Maria Popov. Wir sprechen darüber, wie eng Begehren, Normen und Macht miteinander verwoben sind – und was es bedeutet, einfach mal keinen Bock zu haben.',
    hosts: ['Franca', 'Lotta'],
    contentNotes: ['Sexualität', 'gesellschaftlicher Druck'],
  },
  {
    number: 32,
    slug: '32-aspecmed-wer-oder-was',
    title: 'A*specMed: Wer oder was ist das eigentlich?',
    date: '2026-01-21',
    duration: '52 Min.',
    categories: ['Medizin', 'Asexualität', 'Aromantik'],
    excerpt:
      'Zu Gast ist A*specMed – eine Gruppe für mehr Wissen über Asexualität und Aromantik im medizinischen Bereich.',
    description:
      'Eine Folge über die Sichtbarkeit von Asexualität und Aromantik im medizinischen Bereich. Zu Gast ist A*specMed, eine Gruppe, die sich für mehr Wissen und Sensibilität in Medizin und Therapie einsetzt. Es geht um Pathologisierung, um gute Versorgung und darum, was sich ändern muss.',
    hosts: ['Franca'],
    contentNotes: ['Pathologisierung', 'medizinische Diskriminierung'],
  },
  {
    number: 31,
    slug: '31-a-feminism',
    title: 'A*Feminism: Aspec* und Feminismus zusammen gedacht',
    date: '2025-12-24',
    duration: '49 Min.',
    categories: ['Feminismus', 'Aromantik', 'Asexualität'],
    excerpt:
      'Lotta und Franca darüber, wie feministische Debatten um asexuelle und aromantische Perspektiven ergänzt werden können.',
    description:
      'Lotta und Franca sprechen darüber, wie feministische Bücher und Debatten um asexuelle und aromantische Perspektiven ergänzt werden können. Eine Folge über intersektionalen Feminismus, über Leerstellen und über das Potenzial, Bewegungen breiter zu denken.',
    hosts: ['Lotta', 'Franca'],
  },
  {
    number: 30,
    slug: '30-musik-die-verbindet',
    title: 'Musik, die verbindet? – Perspektiven aus dem a*spec',
    date: '2025-12-03',
    duration: '55 Min.',
    categories: ['Musik', 'Medien', 'Community'],
    excerpt:
      'Über Musik, Popkultur, Liebesnormen und Songs, die asexuelle oder aromantische Perspektiven sichtbar machen.',
    description:
      'Eine Folge über Musik, Popkultur, Liebesnormen und Songs, die asexuelle oder aromantische Perspektiven sichtbar machen. Wir teilen Lieblingsstücke, hinterfragen romantische Erzählungen im Pop und fragen: Welche Musik verbindet uns eigentlich?',
    hosts: ['Samu', 'Merlin'],
  },
  {
    number: 29,
    slug: '29-questioning-und-erste-schritte',
    title: 'Questioning: Erste Schritte auf dem a*Spektrum',
    date: '2025-11-05',
    duration: '47 Min.',
    categories: ['Community', 'Asexualität', 'Aromantik'],
    excerpt:
      'Ein niedrigschwelliger Einstieg für Menschen, die sich gerade fragen, ob sie zum a*Spektrum gehören.',
    description:
      'Was bedeutet eigentlich „questioning“? In dieser Folge geht es um erste Schritte, um Unsicherheiten und um die Erfahrung, sich selbst kennenzulernen. Ein niedrigschwelliger Einstieg für alle, die gerade am Anfang stehen.',
    hosts: ['Lotta', 'Alan'],
  },
  {
    number: 28,
    slug: '28-aspec-in-serien',
    title: 'Aspec* in Serien: Repräsentation auf dem Bildschirm',
    date: '2025-10-08',
    duration: '1 Std. 02 Min.',
    categories: ['Medien', 'Community'],
    excerpt:
      'Paula und Lea über asexuelle und aromantische Figuren in Serien – Highlights, Klischees und Wünsche.',
    description:
      'Paula und Lea sprechen über asexuelle und aromantische Figuren in Serien. Welche Darstellungen funktionieren, welche reproduzieren Klischees und was wünschen wir uns für die Zukunft der Repräsentation?',
    hosts: ['Paula', 'Lea'],
  },
]

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return EPISODES.find((e) => e.slug === slug)
}
