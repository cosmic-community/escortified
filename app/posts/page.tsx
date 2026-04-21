import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'All Posts - Escortified Blog',
  description: 'Browse all articles and stories from Escortified.',
}

export default async function PostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">All Posts</h1>
          <p className="text-lg text-gray-600">Explore all our stories and insights</p>
        </div>
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-16">No posts available yet.</p>
        )}
      </div>
    </div>
  )
}