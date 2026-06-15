// Mock blog posts. In production these are fetched from the headless Ghost CMS
// (see src/lib/ghost.ts). The shape mirrors a normalised Ghost post.

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string // ISO
  readingTime: string
  tags: string[]
  author: string
  // Tailwind gradient classes used for the cover placeholder.
  cover: string
  html: string
}

export const BLOG_TAGS = ['Wissen', 'Community', 'Repräsentation', 'Behind the Scenes', 'Veranstaltungen']

export const POSTS: BlogPost[] = [
  {
    slug: 'was-bedeutet-aspec',
    title: 'Was bedeutet eigentlich „a*spec“?',
    excerpt:
      'Ein kompakter Einstieg in das aromantische und asexuelle Spektrum – ohne Vorwissen, mit viel Raum für Vielfalt.',
    date: '2026-05-20',
    readingTime: '6 Min.',
    tags: ['Wissen', 'Community'],
    author: 'Clara',
    cover: 'from-grape to-grape-soft',
    html: '<p>Das a*Spektrum umfasst eine große Bandbreite an Identitäten. Asexualität beschreibt – grob gesagt – wenig oder keine sexuelle Anziehung, Aromantik wenig oder keine romantische Anziehung. Doch das Spektrum ist viel reicher als diese kurzen Definitionen.</p><h2>Ein Spektrum, kein Schalter</h2><p>Identitäten auf dem a*Spektrum sind selten Schwarz-Weiß. Zwischen „immer“ und „nie“ liegen viele Erfahrungen – demisexuell, grausexuell, demiromantisch und viele mehr.</p><p>In diesem Beitrag geben wir einen niedrigschwelligen Überblick und verlinken Folgen, die tiefer ins Thema einsteigen.</p>',
  },
  {
    slug: 'aspec-repraesentation-in-serien',
    title: 'Aspec*-Repräsentation in Serien: Was funktioniert?',
    excerpt:
      'Von gelungenen Figuren bis zu müden Klischees – ein Blick darauf, wie Serien asexuelle und aromantische Menschen zeigen.',
    date: '2026-04-30',
    readingTime: '8 Min.',
    tags: ['Repräsentation', 'Wissen'],
    author: 'Paula',
    cover: 'from-frosting to-frosting-soft',
    html: '<p>Repräsentation prägt, wie wir uns selbst und andere sehen. In den letzten Jahren sind einige bemerkenswerte aspec*-Figuren auf unseren Bildschirmen aufgetaucht.</p><h2>Mehr als ein Running Gag</h2><p>Gute Repräsentation behandelt Asexualität nicht als Problem, das gelöst werden muss. Sie zeigt erfüllte Leben, Beziehungen und Communitys.</p>',
  },
  {
    slug: 'hinter-den-kulissen-folge-30',
    title: 'Hinter den Kulissen: Wie Folge 30 entstanden ist',
    excerpt:
      'Vom ersten Themenbrainstorming bis zum fertigen Schnitt – ein Blick in unsere Podcast-Werkstatt.',
    date: '2026-04-02',
    readingTime: '5 Min.',
    tags: ['Behind the Scenes'],
    author: 'Samu',
    cover: 'from-leaf to-leaf-soft',
    html: '<p>Eine Folge entsteht in vielen Schritten: Themenfindung, Recherche, Aufnahme, Schnitt, Transkript und Veröffentlichung. Wir nehmen euch mit hinter die Kulissen von „Musik, die verbindet?“.</p>',
  },
  {
    slug: 'allonormativitaet-erklaert',
    title: 'Allonormativität: ein Wort, das vieles erklärt',
    excerpt:
      'Warum die Annahme, dass alle Menschen sexuelle und romantische Anziehung empfinden, so wirkmächtig ist.',
    date: '2026-03-12',
    readingTime: '7 Min.',
    tags: ['Wissen'],
    author: 'Hannah',
    cover: 'from-ink to-ink-700',
    html: '<p>Allonormativität bezeichnet die gesellschaftliche Annahme, dass alle Menschen sexuelle und/oder romantische Anziehung empfinden – und dass dies der Normalfall sei. Diese Annahme steckt in Filmen, Liedern, Erwartungen und Gesetzen.</p>',
  },
  {
    slug: 'community-event-rueckblick',
    title: 'Rückblick: Unser erstes Community-Treffen',
    excerpt:
      'Kuchen, Kennenlernen und gute Gespräche – ein Bericht von unserem ersten Treffen in echt.',
    date: '2026-02-18',
    readingTime: '4 Min.',
    tags: ['Veranstaltungen', 'Community'],
    author: 'Merlin',
    cover: 'from-grape-soft to-frosting',
    html: '<p>Was passiert, wenn man eine Online-Community in einen echten Raum holt? Sehr viel Herzlichkeit – und natürlich Kuchen. Hier ist unser Rückblick.</p>',
  },
  {
    slug: 'buecher-mit-aspec-figuren',
    title: '5 Bücher mit aspec*-Figuren, die wir lieben',
    excerpt:
      'Eine kuratierte Leseliste mit Romanen, in denen asexuelle und aromantische Figuren im Mittelpunkt stehen.',
    date: '2026-01-28',
    readingTime: '6 Min.',
    tags: ['Repräsentation', 'Community'],
    author: 'Clara',
    cover: 'from-frosting-soft to-grape',
    html: '<p>Bücher können Türen öffnen. Diese fünf Romane stellen aspec*-Figuren ins Zentrum – mal leise, mal laut, immer berührend.</p>',
  },
  {
    slug: 'split-attraction-model',
    title: 'Das Split-Attraction-Model einfach erklärt',
    excerpt:
      'Romantische und sexuelle Anziehung getrennt denken – warum dieses Modell für viele Menschen hilfreich ist.',
    date: '2026-01-10',
    readingTime: '5 Min.',
    tags: ['Wissen'],
    author: 'Lotta',
    cover: 'from-leaf to-grape-soft',
    html: '<p>Das Split-Attraction-Model trennt romantische von sexueller Anziehung und hilft, eigene Erfahrungen präziser zu beschreiben.</p>',
  },
  {
    slug: 'aspec-im-studium',
    title: 'Aspec* im Studium: zwischen Lücke und Sichtbarkeit',
    excerpt:
      'Wie wenig aromantische und asexuelle Perspektiven in vielen Studienfächern vorkommen – und warum das ein Problem ist.',
    date: '2025-12-15',
    readingTime: '7 Min.',
    tags: ['Wissen', 'Community'],
    author: 'Alan',
    cover: 'from-ink to-grape',
    html: '<p>In vielen Studienfächern fehlen aspec*-Perspektiven fast vollständig. Wir schauen, wo Leerstellen sind und wie man sie füllt.</p>',
  },
  {
    slug: 'community-treffen-2026',
    title: 'Save the Date: Community-Treffen 2026',
    excerpt:
      'Wir planen das nächste Treffen – mit Workshops, Austausch und natürlich genug Zeit zum Kennenlernen.',
    date: '2025-11-20',
    readingTime: '3 Min.',
    tags: ['Veranstaltungen', 'Community'],
    author: 'Franca',
    cover: 'from-frosting to-leaf-soft',
    html: '<p>Das nächste Community-Treffen wirft seine Schatten voraus. Hier erfährst du, was geplant ist und wie du dabei sein kannst.</p>',
  },
  {
    slug: 'podcasts-die-wir-hoeren',
    title: 'Podcasts, die wir selbst gerne hören',
    excerpt:
      'Eine kleine Empfehlungsliste aus dem Team – von queeren Talks bis zu Wissensformaten.',
    date: '2025-10-28',
    readingTime: '4 Min.',
    tags: ['Behind the Scenes', 'Community'],
    author: 'Lea',
    cover: 'from-grape to-frosting-soft',
    html: '<p>Womit füllen wir eigentlich unsere eigenen Ohren? Das Team teilt seine liebsten Podcasts.</p>',
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug)
}
