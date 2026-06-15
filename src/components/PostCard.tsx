import { Link } from 'react-router-dom'
import type { BlogPost } from '../data/posts'
import { ArrowRight } from './Icons'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white shadow-pop transition-all duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-pop-lg"
    >
      <div className={`relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-gradient-to-br ${post.cover}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-7xl text-white/35 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            🍰
          </span>
        </div>
        {post.tags[0] && (
          <span className="absolute left-4 top-4 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-extrabold text-ink">
            {post.tags[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-bold text-ink/50">
          <span>{formatDate(post.date)}</span>
          <span className="text-ink/25">•</span>
          <span>{post.readingTime}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-grape">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/65">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-ink/10 pt-4">
          <span className="text-sm font-bold text-ink/55">von {post.author}</span>
          <span className="flex items-center gap-1 text-sm font-extrabold text-grape">
            Lesen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
