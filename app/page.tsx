import AdsterraNative from "@/components/AdsterraNative";
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import GuideCard from '@/components/GuideCard'
import Image from 'next/image'

export default async function Home() {
  const posts = await getAllPosts()
  const featuredPosts = posts.slice(0, 6)
  
  // 分类指南
  const walkthroughs = posts.filter(p => p.title.toLowerCase().includes('chapter') || p.title.toLowerCase().includes('walkthrough'))
  const characterGuides = posts.filter(p => p.title.toLowerCase().includes('character'))
  const achievementGuides = posts.filter(p => p.title.toLowerCase().includes('achievement'))
  const tips = posts.filter(p => p.title.toLowerCase().includes('tip') || p.title.toLowerCase().includes('beginner'))

  return (
    <div>
      {/* Hero Section - Inspired by dispatchgame.net */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white overflow-hidden min-h-[600px] flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHptMCAxNmMwIDIuMjEtMS43OSA0LTQgNHMtNC0xLjc5LTQtNCAxLjc5LTQgNC00IDQgMS43OSA0IDR6bTE2IDBjMCAyLjIxLTEuNzkgNC00IDRzLTQtMS43OS00LTQgMS43OS00IDQtNCA0IDEuNzkgNCA0em0tMTYgMTZjMCAyLjIxLTEuNzkgNC00IDRzLTQtMS43OS00LTQgMS43OS00IDQtNCA0IDEuNzkgNCA0em0xNiAwYzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHptLTE2LTE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block mb-4">
                <span className="px-4 py-2 bg-indigo-500/30 backdrop-blur-sm rounded-full text-sm font-semibold border border-indigo-400/50 text-indigo-200">
                  🎮 Official Fan Guide • Updated Daily
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                <span className="block">Dispatch</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Complete Walkthrough
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Master every chapter, make perfect choices, and unlock all achievements. Your ultimate companion for Robert Robertson's journey through the world of reformed villains.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/guides/chapter-1-walkthrough" 
                  className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:from-indigo-500 hover:to-purple-500 transition-all hover:scale-105 shadow-2xl flex items-center justify-center gap-2"
                >
                  🚀 Start Chapter 1
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link 
                  href="/guides" 
                  className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/20 flex items-center justify-center gap-2"
                >
                  📚 Browse All Guides
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-400">{posts.length}</div>
                  <div className="text-sm text-gray-400">Guides</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">8</div>
                  <div className="text-sm text-gray-400">Chapters</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-400">50+</div>
                  <div className="text-sm text-gray-400">Achievements</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Placeholder for game visual */}
                <div className="relative bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10 shadow-2xl">
                  <div className="space-y-4">
                    {/* Feature cards */}
                    {[
                      { icon: '📖', title: 'Chapter Guides', desc: 'Detailed walkthroughs' },
                      { icon: '👤', title: 'Character Database', desc: 'Complete profiles' },
                      { icon: '🏆', title: 'Achievement Hunter', desc: '100% completion' },
                      { icon: '🧩', title: 'Puzzle Solutions', desc: 'Step-by-step help' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all">
                        <div className="text-4xl">{item.icon}</div>
                        <div>
                          <div className="font-bold text-white">{item.title}</div>
                          <div className="text-sm text-gray-400">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* Categories Section - Like dispatchgame.net navigation */}
      <section className="container mx-auto px-4 py-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              title: 'Chapter Walkthroughs', 
              icon: '📖', 
              count: walkthroughs.length,
              color: 'from-blue-600 to-indigo-600',
              desc: 'Complete guides for every chapter',
              link: '/guides'
            },
            { 
              title: 'Characters', 
              icon: '👤', 
              count: characterGuides.length,
              color: 'from-purple-600 to-pink-600',
              desc: 'Detailed character profiles',
              link: '/guides'
            },
            { 
              title: 'Achievements', 
              icon: '🏆', 
              count: achievementGuides.length,
              color: 'from-amber-600 to-orange-600',
              desc: 'Unlock every achievement',
              link: '/guides/achievement-guide'
            },
            { 
              title: 'Tips & Tricks', 
              icon: '💡', 
              count: tips.length,
              color: 'from-green-600 to-emerald-600',
              desc: 'Pro strategies & secrets',
              link: '/guides/beginner-tips'
            }
          ].map((cat, i) => (
            <Link key={i} href={cat.link} className="group">
              <div className={`relative bg-gradient-to-br ${cat.color} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden`}>
                {/* Background decoration */}
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{cat.icon}</div>
                    <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-bold">
                      {cat.count}+
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-white/80 text-sm mb-4">{cat.desc}</p>
                  <div className="flex items-center text-white font-semibold group-hover:gap-3 transition-all gap-2">
                    <span>Explore</span>
                    <span className="text-xl">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <AdsterraNative slot={1} />

      {/* About Game Section - Enhanced dispatchgame.net style */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Dispatch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A narrative-driven adventure that puts you in the shoes of a former superhero managing reformed villains
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left - Game Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                  🎮
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">The Story</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Play as <strong>Robert Robertson</strong>, a former superhero turned dispatcher. 
                    Navigate complex moral choices while managing a team of reformed supervillains in this narrative adventure.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                  🎭
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Voice Cast</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Features an all-star cast including <strong>Aaron Paul</strong> (Breaking Bad), 
                    bringing the characters to life with exceptional performances.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                  🏆
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Critical Success</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Over <strong className="text-purple-600">1 million copies sold</strong> in its first 10 days. 
                    Released October 2025 by <strong>AdHoc Studio</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features Grid */}
          <div>
            <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-2xl p-8 shadow-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Key Features</h3>
              <div className="space-y-4">
                {[
                  { icon: '📖', title: '8 Story Chapters', desc: 'Branching narratives with consequences' },
                  { icon: '🎯', title: 'Decision System', desc: 'Your choices shape the story' },
                  { icon: '👥', title: 'Team Management', desc: 'Build relationships with your team' },
                  { icon: '🎬', title: 'Multiple Endings', desc: 'Discover different outcomes' },
                  { icon: '🏅', title: '50+ Achievements', desc: 'Unlock all secrets' },
                  { icon: '🎨', title: 'Stunning Visuals', desc: 'Beautiful art direction' }
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all">
                    <span className="text-2xl">{feature.icon}</span>
                    <div>
                      <div className="font-semibold">{feature.title}</div>
                      <div className="text-sm text-gray-400">{feature.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Platform Tags */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Available On</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Steam', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch', 'PC'].map((platform) => (
              <span key={platform} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
                {platform}
              </span>
            ))}
          </div>
        </div>
      </section>
      <AdsterraNative slot={2} />

      {/* Latest Guides Section - dispatchgame.net inspired */}
      <section className="bg-gradient-to-br from-gray-50 to-indigo-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold">
                📚 Latest Updates
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Featured Guides
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start your journey with our most comprehensive walkthroughs and strategies
            </p>
          </div>

          {/* Featured Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPosts.map((post, index) => (
              <GuideCard key={post.slug} post={post} index={index} />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link 
              href="/guides"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 shadow-2xl"
            >
              <span>Browse All {posts.length} Guides</span>
              <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </section>
      <AdsterraNative slot={3} />

      {/* Tools & Resources Section - dispatchgame.net style */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            🛠️ Tools & Resources
          </h2>
          <p className="text-xl text-gray-600">
            Interactive tools to enhance your gameplay experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🎯',
              title: 'Team Builder',
              desc: 'Plan your perfect team composition for each mission',
              color: 'from-blue-500 to-cyan-500',
              soon: false
            },
            {
              icon: '📊',
              title: 'Mission Calculator',
              desc: 'Calculate success rates based on your choices',
              color: 'from-purple-500 to-pink-500',
              soon: true
            },
            {
              icon: '🗺️',
              title: 'Decision Tree',
              desc: 'Explore all possible story branches and endings',
              color: 'from-amber-500 to-orange-500',
              soon: true
            }
          ].map((tool, i) => (
            <div key={i} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100">
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${tool.color} rounded-t-2xl`}></div>
              {tool.soon && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
                    Coming Soon
                  </span>
                </div>
              )}
              <div className={`w-16 h-16 bg-gradient-to-br ${tool.color} rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                {tool.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{tool.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{tool.desc}</p>
              {!tool.soon && (
                <button className="text-indigo-600 font-semibold hover:gap-2 flex items-center gap-1 transition-all">
                  <span>Try Now</span>
                  <span>→</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
      <AdsterraNative slot={4} />

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHptMCAxNmMwIDIuMjEtMS43OSA0LTQgNHMtNC0xLjc5LTQtNCAxLjc5LTQgNC00IDQgMS43OSA0IDR6bTE2IDBjMCAyLjIxLTEuNzkgNC00IDRzLTQtMS43OS00LTQgMS43OS00IDQtNCA0IDEuNzkgNCA0em0tMTYgMTZjMCAyLjIxLTEuNzkgNC00IDRzLTQtMS43OS00LTQgMS43OS00IDQtNCA0IDEuNzkgNCA0em0xNiAwYzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHptLTE2LTE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-6xl mb-6">🎮</div>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Ready to Master Dispatch?
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Join thousands of players using our comprehensive guides to unlock every secret, 
              make perfect choices, and achieve 100% completion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/guides/chapter-1-walkthrough"
                className="bg-white text-indigo-600 px-10 py-5 rounded-xl font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-2xl"
              >
                🚀 Start Your Journey
              </Link>
              <Link 
                href="/guides"
                className="bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30"
              >
                📚 Explore All Guides
              </Link>
            </div>

            {/* Community Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-indigo-400 mb-2">{posts.length}+</div>
                <div className="text-sm text-gray-400">Detailed Guides</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">50K+</div>
                <div className="text-sm text-gray-400">Monthly Readers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-400 mb-2">100%</div>
                <div className="text-sm text-gray-400">Free Forever</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
