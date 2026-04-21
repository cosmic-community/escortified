import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white font-bold">
              E
            </div>
            <span className="text-xl font-bold text-gray-900">Escortified</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/posts" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Posts
            </Link>
            <Link href="/authors" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Authors
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">
              Categories
            </Link>
          </nav>

          <Link
            href="/posts"
            className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded-lg font-medium transition-colors"
          >
            Read Blog
          </Link>
        </div>
      </div>
    </header>
  )
}