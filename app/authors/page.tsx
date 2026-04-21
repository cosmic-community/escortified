import Link from 'next/link'
import { getAllAuthors } from '@/lib/cosmic'

export const metadata = {
  title: 'Authors - Escortified Blog',
  description: 'Meet the writers behind our stories.',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Authors</h1>
          <p className="text-lg text-gray-600">Meet the writers behind our stories</p>
        </div>
        {authors.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {authors.map((author) => (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow text-center group"
              >
                {author.metadata?.avatar ? (
                  <img
                    src={`${author.metadata.avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                    alt={author.title}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 ring-4 ring-orange-100 group-hover:ring-brand-500 transition-all"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-brand-500 flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                    {author.title.charAt(0)}
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {author.title}
                </h3>
                {author.metadata?.bio && (
                  <p className="text-gray-600 text-sm line-clamp-3">{author.metadata.bio}</p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-16">No authors available yet.</p>
        )}
      </div>
    </div>
  )
}