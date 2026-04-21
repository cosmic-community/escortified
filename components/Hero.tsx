import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-300 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-orange-200 text-sm font-medium text-brand-700 mb-6 shadow-sm">
          <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
          Fresh stories published weekly
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Stories that
          <span className="block bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
            Inspire & Inform
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Discover insights, perspectives, and stories from our community of writers.
          Trusted content, always.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/posts"
            className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3.5 rounded-lg font-semibold transition-colors shadow-lg shadow-brand-500/30"
          >
            Start Reading
          </Link>
          <Link
            href="/authors"
            className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-3.5 rounded-lg font-semibold transition-colors border border-gray-200"
          >
            Meet Our Authors
          </Link>
        </div>
      </div>
    </section>
  )
}