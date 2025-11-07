import Link from 'next/link'
import { Post } from '@/lib/posts'

const getIconForPost = (title: string) => {
  if (title.toLowerCase().includes('chapter')) return '📖'
  if (title.toLowerCase().includes('character')) return '👤'
  if (title.toLowerCase().includes('achievement')) return '🏆'
  if (title.toLowerCase().includes('tip') || title.toLowerCase().includes('beginner')) return '💡'
  if (title.toLowerCase().includes('puzzle') || title.toLowerCase().includes('bomb')) return '🧩'
  if (title.toLowerCase().includes('walkthrough')) return '🎮'
  return '📝'
}

const getGradientForPost = (index: number) => {
  const gradients = [
    'from-indigo-500 to-purple-500',
    'from-purple-500 to-pink-500',
    'from-pink-500 to-rose-500',
    'from-blue-500 to-indigo-500',
    'from-violet-500 to-purple-500',
    'from-fuchsia-500 to-pink-500',
  ]
  return gradients[index % gradients.length]
}

export default function GuideCard({ post, index = 0 }: { post: Post; index?: number }) {
  const icon = getIconForPost(post.title)
  const gradient = getGradientForPost(index)

  return (
    <Link href={`/guides/${post.slug}`} className="group block h-full">
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 h-full flex flex-col border border-gray-100 group-hover:-translate-y-2">
        {/* Icon Header */}
        <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-md`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-gray-500">
            <span className="text-lg">📅</span>
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <span className="text-lg">⏱️</span>
            <span className="font-medium">{post.readTime}</span>
          </div>
        </div>

        {/* Read More Indicator */}
        <div className="mt-4 flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
          <span>Read Guide</span>
          <span className="text-xl">→</span>
        </div>
      </div>
    </Link>
  )
}

