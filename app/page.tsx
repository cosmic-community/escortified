import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const posts = await getAllPosts()
  const categories = await getAllCategories()
  
  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div>
      <Hero />
      
      {featuredPost && (
        <section className="py-16 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Featured Story</h2>
              <Link href="/posts" className="text-brand-600 hover:text-brand-700 font-medium">
                View all posts →
              </Link>
            </div>
            <Link href={`/posts/${featuredPost.slug}`} className="block group">
              <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                {featuredPost.metadata?.featured_image && (
                  <div className="aspect-video md:aspect-auto overflow-hidden">
                    <img
                      src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-brand-600 transition-colors">
                    {featuredPost.title}
                  </h3>
                  {featuredPost.metadata?.excerpt && (
                    <p className="text-gray-600 text-lg mb-6">{featuredPost.metadata.excerpt}</p>
                  )}
                  {featuredPost.metadata?.author && (
                    <div className="flex items-center gap-3">
                      {featuredPost.metadata.author.metadata?.avatar && (
                        <img
                          src={`${featuredPost.metadata.author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                          alt={featuredPost.metadata.author.title}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{featuredPost.metadata.author.title}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(featuredPost.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="px-5 py-2.5 bg-orange-50 text-brand-700 rounded-full hover:bg-brand-500 hover:text-white font-medium transition-colors"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Recent Posts</h2>
          {recentPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-12">No posts yet. Check back soon!</p>
          )}
        </div>
      </section>
    </div>
  )
}