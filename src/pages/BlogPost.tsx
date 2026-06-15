import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DOMPurify from 'dompurify'
import { fetchPostBySlug } from '../lib/ghost'
import type { BlogPost } from '../data/posts'
import FloatingBoxes from '../components/FloatingBoxes'
import { Pill } from '../components/ui'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogPost | null | undefined>(undefined)

  useEffect(() => {
    let active = true
    if (slug) {
      fetchPostBySlug(slug).then((p) => active && setPost(p ?? null))
    }
    return () => {
      active = false
    }
  }, [slug])

  if (post === undefined) {
    return <div className="container-prose py-24 text-center text-ink/50">Lädt…</div>
  }

  if (post === null) {
    return (
      <div className="container-prose py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Artikel nicht gefunden</h1>
        <Link to="/blog" className="btn-primary mt-6">
          Zum Blog
        </Link>
      </div>
    )
  }

  return (
    <article>
      <div className={`relative overflow-hidden bg-gradient-to-br ${post.cover}`}>
        <FloatingBoxes tone="dark" />
        <div className="container-prose relative z-10 animate-fade-up py-16 text-white md:py-20">
          <Link to="/blog" className="text-sm font-bold text-white/80 hover:text-white">
            ← Zum Blog
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-white/80">
            <span>{formatDate(post.date)}</span>
            <span className="opacity-50">•</span>
            <span>{post.readingTime}</span>
            <span className="opacity-50">•</span>
            <span>von {post.author}</span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">
            {post.title}
          </h1>
        </div>
      </div>

      <div className="container-prose py-12">
        <div className="mb-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Pill key={tag} color="frosting">
              {tag}
            </Pill>
          ))}
        </div>
        <div
          className="prose-content max-w-3xl text-lg leading-relaxed text-ink/80"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.html) }}
        />

        <div className="mt-12 border-t border-ink/10 pt-8">
          <Link to="/blog" className="btn-ghost">
            ← Weitere Artikel lesen
          </Link>
        </div>
      </div>
    </article>
  )
}
