import Link from 'next/link'
import { getAllCategories } from '@/lib/cosmic'

export const metadata = {
  title: 'Categories - Escortified Blog',
  description: 'Browse posts by category.',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Categories</h1>
          <p className="text-lg text-gray-600">Explore posts by topic</p>
        </div>
        {categories.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all group border-l-4 border-brand-500"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {category.title}
                </h3>
                {category.metadata?.description && (
                  <p className="text-gray-600">{category.metadata.description}</p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-16">No categories available yet.</p>
        )}
      </div>
    </div>
  )
}