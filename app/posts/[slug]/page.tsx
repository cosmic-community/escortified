// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/cosmic'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []
  const content = post.metadata?.content || post.content || ''

  return (
    <article className="bg-white">
      {post.metadata?.featured_image && (
        <div className="w-full h-[400px] md:h-[500px] overflow-hidden bg-gray-100">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=2400&h=1000&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-12">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="px-3 py-1 bg-orange-100 text-brand-700 rounded-full text-sm font-medium hover:bg-brand-500 hover:text-white transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        {post.metadata?.excerpt && (
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{post.metadata.excerpt}</p>
        )}

        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-4 mb-10 pb-10 border-b border-gray-200 group">
            {author.metadata?.avatar && (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-14 h-14 rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                {author.title}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </Link>
        )}

        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/posts" className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium">
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}