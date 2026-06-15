// Places where the podcast can be heard. `primary: true` entries are surfaced
// prominently at the top of the Podcast page; the rest live behind a
// "Alle Plattformen" toggle.

export interface Platform {
  name: string
  url: string
  primary: boolean
  // Tailwind classes for the icon tile background.
  tile: string
}

export const PLATFORMS: Platform[] = [
  { name: 'Spotify', url: 'https://open.spotify.com/', primary: true, tile: 'bg-leaf text-white' },
  { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/', primary: true, tile: 'bg-grape text-white' },
  { name: 'YouTube', url: 'https://youtube.com/', primary: true, tile: 'bg-frosting text-ink' },
  { name: 'Deezer', url: 'https://www.deezer.com/', primary: false, tile: 'bg-ink text-white' },
  { name: 'Overcast', url: 'https://overcast.fm/', primary: false, tile: 'bg-frosting-soft text-ink' },
  { name: 'Podcast Addict', url: 'https://podcastaddict.com/', primary: false, tile: 'bg-leaf-soft text-white' },
  { name: 'TuneIn', url: 'https://tunein.com/', primary: false, tile: 'bg-grape-soft text-white' },
]

// RSS feed (Acast). Wire the real feed URL here; consumed by src/lib/podcast.ts.
export const RSS_FEED_URL = 'https://feeds.acast.com/public/shows/ace-around-the-cake'
