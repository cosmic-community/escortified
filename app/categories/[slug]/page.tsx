// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getPostsByCategory, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((category) => ({ slug: category.slug }))
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-b from-orange-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 bg-brand-500 text-white rounded-full text-sm font-medium mb-4">
            Category
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{category.title}</h1>
          {category.metadata?.description && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{category.metadata.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          {posts.length} {posts.length === 1 ? 'Post' : 'Posts'}
        </h2>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-12">No posts in this category yet.</p>
        )}

        <div className="mt-12 text-center">
          <Link href="/categories" className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium">
            ← Back to all categories
          </Link>
        </div>
      </div>
    </div>
  )
}