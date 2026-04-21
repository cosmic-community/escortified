import Link from 'next/link'
import { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const author = post.metadata?.author
  const categories = post.metadata?.categories || []

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {post.metadata?.featured_image ? (
        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] bg-gradient-to-br from-brand-100 to-orange-200"></div>
      )}

      <div className="p-6">
        {categories.length > 0 && categories[0] && (
          <span className="inline-block px-3 py-1 bg-orange-100 text-brand-700 rounded-full text-xs font-semibold mb-3">
            {categories[0].title}
          </span>
        )}

        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-brand-600 transition-colors">
          {post.title}
        </h3>

        {post.metadata?.excerpt && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.metadata.excerpt}</p>
        )}

        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          {author?.metadata?.avatar ? (
            <img
              src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
              alt={author.title}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : author ? (
            <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-bold">
              {author.title.charAt(0)}
            </div>
          ) : null}
          <div className="flex-1 min-w-0">
            {author && (
              <p className="text-sm font-medium text-gray-900 truncate">{author.title}</p>
            )}
            <p className="text-xs text-gray-500">
              {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}