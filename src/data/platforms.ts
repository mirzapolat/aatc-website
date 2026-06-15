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
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/show/37DH4LBMpDoJWiq4j9JLWZ',
    primary: true,
    tile: 'bg-leaf text-white',
  },
  {
    name: 'Apple Podcasts',
    url: 'https://podcasts.apple.com/de/podcast/ace-around-the-cake-der-podcast-von-f%C3%BCr-asexuelle/id1688688249?l=en',
    primary: true,
    tile: 'bg-grape text-white',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@acearoundthecake',
    primary: true,
    tile: 'bg-frosting text-ink',
  },
  {
    name: 'Deezer',
    url: 'https://www.deezer.com/de/show/1000795212',
    primary: false,
    tile: 'bg-ink text-white',
  },
  {
    name: 'Overcast',
    url: 'https://overcast.fm/p4082355-wSl97X',
    primary: false,
    tile: 'bg-frosting-soft text-ink',
  },
  {
    name: 'Podcast Addict',
    url: 'https://podcastaddict.com/podcast/ace-around-the-cake-der-podcast-von-fur-asexuelle-aromantische-menschen/4145950',
    primary: false,
    tile: 'bg-leaf-soft text-white',
  },
  {
    name: 'TuneIn',
    url: 'https://tunein.com/podcasts/Education-Podcasts/Ace-around-the-Cake-p2811217/?topicId=283788670',
    primary: false,
    tile: 'bg-grape-soft text-white',
  },
]

// RSS feed (Acast). Wire the real feed URL here; consumed by src/lib/podcast.ts.
export const RSS_FEED_URL = 'https://feeds.acast.com/public/shows/ace-around-the-cake'
