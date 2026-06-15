// Podcast data access layer. The app fetches Acast through a same-origin
// endpoint so Vercel and the Docker server can both update episodes at runtime.

import { EPISODES, type Episode } from '../data/episodes'

const RSS_FETCH_URL = '/api/rss'

type EpisodeSection = 'description' | 'contentNotes' | 'shownotes' | 'chapters' | 'transcript' | 'contributors'

interface ParsedDescription {
  description: string
  descriptionHtml: string
  shownotesHtml?: string
  chaptersHtml?: string
  transcriptHtml?: string
  transcriptUrl?: string
  contentNotes?: string[]
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[äàá]/g, 'a')
    .replace(/[öòó]/g, 'o')
    .replace(/[üùú]/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function getChildText(item: Element, localName: string): string {
  const directChild = Array.from(item.children).find((child) => child.localName === localName)
  return directChild?.textContent?.trim() ?? ''
}

function getEpisodeNumber(item: Element, fallback: number): number {
  const episodeTag = getChildText(item, 'episode')
  const fromTag = Number.parseInt(episodeTag, 10)
  if (Number.isFinite(fromTag)) return fromTag

  const title = getChildText(item, 'title')
  const numberMatch = title.match(/^(\d+)/)
  return numberMatch ? Number(numberMatch[1]) : fallback
}

function normalizeText(input: string): string {
  return input.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
}

function stripHtml(input: string): string {
  const doc = new DOMParser().parseFromString(input, 'text/html')
  return normalizeText(doc.body.textContent ?? '')
}

function escapeHtml(input: string): string {
  const div = document.createElement('div')
  div.textContent = input
  return div.innerHTML
}

function isEmptyElement(element: Element): boolean {
  return element.tagName.toLowerCase() === 'br' || normalizeText(element.textContent ?? '') === ''
}

function matchSection(text: string): { section: EpisodeSection; remainder: string } | null {
  const normalized = normalizeText(text)
  const patterns: Array<[EpisodeSection, RegExp]> = [
    ['description', /^folgenbeschreibung\s*:?\s*(.*)$/i],
    ['contentNotes', /^content notes?\s*:?\s*(.*)$/i],
    ['shownotes', /^shownotes?\s*:?\s*(.*)$/i],
    ['chapters', /^(?:kapitel|kapitelmarken|chapters?)\s*:?\s*(.*)$/i],
    ['transcript', /^(?:transkript|transcript)\b\s*:?\s*(.*)$/i],
    ['contributors', /^mitwirkende\s*:?\s*(.*)$/i],
  ]

  for (const [section, pattern] of patterns) {
    const match = normalized.match(pattern)
    if (match) return { section, remainder: match[1]?.trim() ?? '' }
  }

  return null
}

function sectionHtml(elements: Element[]): string {
  return elements.map((element) => element.outerHTML).join('').trim()
}

function textToParagraphHtml(text: string): string {
  return text ? `<p>${escapeHtml(text)}</p>` : ''
}

function getContentNoteItems(html: string): string[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const listItems = Array.from(doc.querySelectorAll('li'))
    .map((item) => normalizeText(item.textContent ?? ''))
    .filter(Boolean)

  if (listItems.length) return listItems

  const paragraphs = Array.from(doc.querySelectorAll('p'))
    .map((item) => normalizeText(item.textContent ?? ''))
    .filter(Boolean)

  const sourceItems = paragraphs.length ? paragraphs : [normalizeText(doc.body.textContent ?? '')]

  return sourceItems.flatMap((item) =>
    item
      .split(/[,;]/)
      .map((part) => part.trim())
      .filter(Boolean),
  )
}

function findTranscriptElement(elements: Element[]): { html?: string; url?: string } {
  const transcriptElement = elements.find((element) => {
    const text = normalizeText(element.textContent ?? '').toLowerCase()
    const href = element.querySelector('a[href]')?.getAttribute('href') ?? ''

    return (
      href.includes('transkripte') ||
      text.includes('das transkript') ||
      text.includes('transkript der podcastfolge') ||
      text.includes('transcript of this episode')
    )
  })

  if (!transcriptElement) return {}

  const link = transcriptElement.querySelector('a[href]')
  return {
    html: transcriptElement.outerHTML,
    url: link?.getAttribute('href') ?? undefined,
  }
}

function parseDescriptionHtml(rawHtml: string): ParsedDescription {
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html')
  const hr = doc.body.querySelector('hr')

  if (hr) {
    let sibling = hr.nextSibling
    while (sibling) {
      const next = sibling.nextSibling
      sibling.remove()
      sibling = next
    }
    hr.remove()
  }

  const elements = Array.from(doc.body.children)
  const sections: Record<EpisodeSection | 'preamble', Element[]> = {
    preamble: [],
    description: [],
    contentNotes: [],
    shownotes: [],
    chapters: [],
    transcript: [],
    contributors: [],
  }

  const transcript = findTranscriptElement(elements)
  let current: EpisodeSection | 'preamble' = 'preamble'

  for (const element of elements) {
    if (isEmptyElement(element)) continue

    const marker = matchSection(element.textContent ?? '')
    if (marker) {
      current = marker.section
      if (marker.remainder) {
        const parsedRemainder = new DOMParser().parseFromString(
          textToParagraphHtml(marker.remainder),
          'text/html',
        ).body.firstElementChild
        if (parsedRemainder) sections[current].push(parsedRemainder)
      }
      continue
    }

    sections[current].push(element)
  }

  const hasDescriptionSection = sections.description.length > 0
  const descriptionHtml = sectionHtml(hasDescriptionSection ? sections.description : sections.preamble)
  const contentNotesHtml = sectionHtml(sections.contentNotes)
  const shownotesHtml = sectionHtml(sections.shownotes)
  const chaptersHtml = sectionHtml(sections.chapters)
  const transcriptHtml = sectionHtml(sections.transcript) || transcript.html

  return {
    description: stripHtml(descriptionHtml || rawHtml),
    descriptionHtml,
    shownotesHtml: shownotesHtml || undefined,
    chaptersHtml: chaptersHtml || undefined,
    transcriptHtml: transcriptHtml || undefined,
    transcriptUrl: transcript.url,
    contentNotes: contentNotesHtml ? getContentNoteItems(contentNotesHtml) : undefined,
  }
}

/** Maps an Acast/iTunes RSS document onto our Episode[] shape. */
export function parseEpisodesFromRss(xml: string): Episode[] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  const items = Array.from(doc.querySelectorAll('item'))

  return items.map((item, idx) => {
    const title = getChildText(item, 'title')
    const number = getEpisodeNumber(item, items.length - idx)
    const description = getChildText(item, 'description') || getChildText(item, 'summary')
    const parsedDescription = parseDescriptionHtml(description)
    const pubDate = getChildText(item, 'pubDate')

    return {
      number,
      slug: slugify(title) || `folge-${number}`,
      title: title.replace(/^\d+\s*[-:–—.]\s*/, ''),
      date: new Date(pubDate || Date.now()).toISOString().slice(0, 10),
      duration: getChildText(item, 'duration') || undefined,
      categories: Array.from(item.querySelectorAll('category'))
        .map((c) => c.textContent?.trim() ?? '')
        .filter(Boolean),
      excerpt: parsedDescription.description.slice(0, 180),
      description: parsedDescription.description,
      descriptionHtml: parsedDescription.descriptionHtml,
      shownotesHtml: parsedDescription.shownotesHtml,
      chaptersHtml: parsedDescription.chaptersHtml,
      transcriptHtml: parsedDescription.transcriptHtml,
      transcriptUrl: parsedDescription.transcriptUrl,
      contentNotes: parsedDescription.contentNotes,
      hosts: [],
      audioUrl: item.querySelector('enclosure')?.getAttribute('url') ?? undefined,
    }
  })
}

export async function fetchEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch(RSS_FETCH_URL)
    if (!res.ok) throw new Error(`RSS request failed: ${res.status}`)
    const xml = await res.text()
    const parsed = parseEpisodesFromRss(xml)
    return parsed.length ? parsed : EPISODES
  } catch (err) {
    console.error('Falling back to mock episodes:', err)
    return EPISODES
  }
}
