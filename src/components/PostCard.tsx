import { Link } from 'react-router-dom'
import type { BlogPost } from '../data/posts'
import { ArrowRight } from './Icons'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function PostCard({ post, view = 'grid' }: { post: BlogPost; view?: 'grid' | 'list' }) {
  const list = view === 'list'

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group h-full overflow-hidden rounded-xl border border-ink/10 bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5 ${
        list ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      <div
        className={`relative bg-gradient-to-br ${post.cover} transition-transform duration-300 ease-out group-hover:scale-105 ${
          list ? 'h-40 shrink-0 sm:h-auto sm:w-56' : 'aspect-[16/9]'
        }`}
      >
        {post.tags[0] && (
          <span className="absolute left-4 top-4 rounded-md bg-white/90 px-2.5 py-1 text-xs font-bold text-ink">
            {post.tags[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-bold text-ink/45">
          <span>{formatDate(post.date)}</span>
          <span className="text-ink/25">•</span>
          <span>{post.readingTime}</span>
        </div>
        <h3 className={`mt-2 font-display font-bold leading-snug text-ink transition-colors group-hover:text-grape ${list ? 'text-2xl' : 'text-xl'}`}>
          {post.title}
        </h3>
        <p className={`mt-2 flex-1 text-sm leading-relaxed text-ink/65 ${list ? 'line-clamp-2' : 'line-clamp-3'}`}>
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
          <span className="text-sm font-bold text-ink/50">von {post.author}</span>
          <span className="flex items-center gap-1 text-sm font-bold text-grape">
            Lesen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
