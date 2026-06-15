// Blog data access layer (headless Ghost CMS).
//
// Today this returns the mock posts from src/data/posts.ts. To go live:
//
//   1. Fill in GHOST_URL and GHOST_CONTENT_API_KEY below (or, preferably, via
//      Vite env vars: VITE_GHOST_URL / VITE_GHOST_KEY in a .env file).
//   2. Flip USE_LIVE_GHOST to `true`.
//
// The Ghost Content API is read-only and CORS-friendly, so it can be called
// directly from the browser. `mapGhostPost` normalises a Ghost post object onto
// our BlogPost shape, so no component changes are needed.

import { POSTS, type BlogPost } from '../data/posts'

const USE_LIVE_GHOST = false

const GHOST_URL = import.meta.env.VITE_GHOST_URL ?? 'https://your-blog.ghost.io'
const GHOST_KEY = import.meta.env.VITE_GHOST_KEY ?? 'YOUR_CONTENT_API_KEY'

interface GhostPost {
  slug: string
  title: string
  custom_excerpt?: string
  excerpt?: string
  published_at: string
  reading_time?: number
  primary_author?: { name: string }
  tags?: { name: string }[]
  html: string
}

const COVERS = [
  'from-grape to-grape-soft',
  'from-frosting to-frosting-soft',
  'from-leaf to-leaf-soft',
  'from-ink to-ink-700',
  'from-grape-soft to-frosting',
]

export function mapGhostPost(post: GhostPost, idx = 0): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.custom_excerpt ?? post.excerpt ?? '',
    date: post.published_at.slice(0, 10),
    readingTime: `${post.reading_time ?? 5} Min.`,
    tags: post.tags?.map((t) => t.name) ?? [],
    author: post.primary_author?.name ?? 'ACE AROund the Cake',
    cover: COVERS[idx % COVERS.length],
    html: post.html,
  }
}

async function fetchFromGhost(): Promise<BlogPost[]> {
  const url = `${GHOST_URL}/ghost/api/content/posts/?key=${GHOST_KEY}&include=tags,authors&limit=all`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Ghost request failed: ${res.status}`)
  const data = (await res.json()) as { posts: GhostPost[] }
  return data.posts.map(mapGhostPost)
}

export async function fetchPosts(): Promise<BlogPost[]> {
  if (!USE_LIVE_GHOST) return POSTS
  try {
    return await fetchFromGhost()
  } catch (err) {
    console.error('Falling back to mock posts:', err)
    return POSTS
  }
}

export async function fetchPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await fetchPosts()
  return posts.find((p) => p.slug === slug)
}
