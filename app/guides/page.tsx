import { getAllPosts } from '@/lib/posts'
import GuideCard from '@/components/GuideCard'
import Link from 'next/link'

export const metadata = {
  title: 'All Guides - Dispatch Game',
  description: 'Browse all walkthroughs and guides for Dispatch Game',
}

export default async function GuidesPage() {
  const posts = await getAllPosts()

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            📚 All Guides
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Complete collection of walkthroughs, tips, and strategies for Dispatch Game
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
              {posts.length} Total Guides
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
              Updated Daily
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
              100% Free
            </span>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="container mx-auto px-4 py-16">
        {/* Quick Navigation */}
        <div className="mb-12 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">📑 Quick Navigation</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Link href="#walkthroughs" className="px-4 py-3 bg-indigo-50 hover:bg-indigo-100 rounded-xl text-indigo-700 font-semibold text-center transition-colors">
              🎮 Walkthroughs
            </Link>
            <Link href="#characters" className="px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-xl text-purple-700 font-semibold text-center transition-colors">
              👤 Characters
            </Link>
            <Link href="#achievements" className="px-4 py-3 bg-pink-50 hover:bg-pink-100 rounded-xl text-pink-700 font-semibold text-center transition-colors">
              🏆 Achievements
            </Link>
            <Link href="#tips" className="px-4 py-3 bg-orange-50 hover:bg-orange-100 rounded-xl text-orange-700 font-semibold text-center transition-colors">
              💡 Tips & Tricks
            </Link>
          </div>
        </div>

        {/* All Guides */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <GuideCard key={post.slug} post={post} index={index} />
          ))}
        </div>

        {/* No Guides Fallback */}
        {posts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No guides yet</h3>
            <p className="text-gray-600">Check back soon for new content!</p>
          </div>
        )}
      </section>

      {/* Help CTA */}
      <section className="container mx-auto px-4 pb-16">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg mb-6 text-white/90">
            We're constantly adding new guides and walkthroughs. Check back regularly for updates!
          </p>
          <Link 
            href="/"
            className="inline-block bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            🏠 Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}

