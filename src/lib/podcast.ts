// Podcast data access layer.
//
// Today this returns the curated mock episodes from src/data/episodes.ts so the
// UI is fully functional offline. To go live with the real Acast feed:
//
//   1. Set RSS_FEED_URL in src/data/platforms.ts to the real Acast feed.
//   2. Flip USE_LIVE_FEED to `true`.
//   3. Because browsers block cross-origin RSS requests, point RSS_FETCH_URL at
//      a proxy you control (a tiny serverless function that fetches the feed and
//      returns it with permissive CORS headers) — or pre-build a JSON file at
//      deploy time and fetch that instead.
//
// `parseEpisodesFromRss` already maps the standard RSS + iTunes podcast tags
// onto our Episode shape, so the rest of the app needs no changes.

import { EPISODES, type Episode } from '../data/episodes'
import { RSS_FEED_URL } from '../data/platforms'

const USE_LIVE_FEED = false
// e.g. `https://your-proxy.example.com/?url=${encodeURIComponent(RSS_FEED_URL)}`
const RSS_FETCH_URL = RSS_FEED_URL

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

/** Maps an Acast/iTunes RSS document onto our Episode[] shape. */
export function parseEpisodesFromRss(xml: string): Episode[] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  const items = Array.from(doc.querySelectorAll('item'))

  return items.map((item, idx) => {
    const get = (tag: string) => item.querySelector(tag)?.textContent?.trim() ?? ''
    const title = get('title')
    const numberMatch = title.match(/^(\d+)/)
    const number = numberMatch ? Number(numberMatch[1]) : items.length - idx
    const description = get('description') || get('summary')

    return {
      number,
      slug: slugify(title) || `folge-${number}`,
      title: title.replace(/^\d+:\s*/, ''),
      date: new Date(get('pubDate') || Date.now()).toISOString().slice(0, 10),
      duration: get('duration') || undefined,
      categories: Array.from(item.querySelectorAll('category'))
        .map((c) => c.textContent?.trim() ?? '')
        .filter(Boolean),
      excerpt: description.replace(/<[^>]+>/g, '').slice(0, 180),
      description,
      hosts: [],
      audioUrl: item.querySelector('enclosure')?.getAttribute('url') ?? undefined,
    }
  })
}

export async function fetchEpisodes(): Promise<Episode[]> {
  if (!USE_LIVE_FEED) return EPISODES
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
