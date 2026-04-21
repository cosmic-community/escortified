// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-b from-orange-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          {author.metadata?.avatar ? (
            <img
              src={`${author.metadata.avatar.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
              alt={author.title}
              className="w-32 h-32 rounded-full object-cover mx-auto mb-6 ring-4 ring-white shadow-lg"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-brand-500 flex items-center justify-center mx-auto mb-6 text-white text-4xl font-bold shadow-lg">
              {author.title.charAt(0)}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{author.title}</h1>
          {author.metadata?.bio && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{author.metadata.bio}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Posts by {author.title} ({posts.length})
        </h2>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-12">No posts by this author yet.</p>
        )}

        <div className="mt-12 text-center">
          <Link href="/authors" className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium">
            ← Back to all authors
          </Link>
        </div>
      </div>
    </div>
  )
}