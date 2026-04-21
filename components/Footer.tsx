import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white font-bold">
                E
              </div>
              <span className="text-xl font-bold text-white">Escortified</span>
            </div>
            <p className="text-sm text-gray-400">
              Stories, insights, and articles from our team.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-brand-500 transition-colors">Home</Link></li>
              <li><Link href="/posts" className="hover:text-brand-500 transition-colors">All Posts</Link></li>
              <li><Link href="/authors" className="hover:text-brand-500 transition-colors">Authors</Link></li>
              <li><Link href="/categories" className="hover:text-brand-500 transition-colors">Categories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-brand-500 transition-colors cursor-pointer">Our Mission</span></li>
              <li><span className="hover:text-brand-500 transition-colors cursor-pointer">Team</span></li>
              <li><span className="hover:text-brand-500 transition-colors cursor-pointer">Contact</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm text-gray-400 mb-3">
              Follow our latest stories and updates.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Escortified. All rights reserved.
        </div>
      </div>
    </footer>
  )
}