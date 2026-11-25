import { getPostBySlug, getAllPosts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

type GuidePageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: GuidePageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  
  return {
    title: `${post.title} - Dispatch Game`,
    description: post.excerpt,
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  
  if (!post) {
    notFound()
  }

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/guides" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
            <span className="text-xl">←</span>
            Back to All Guides
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-white/90">
            <div className="flex items-center gap-2">
              <span className="text-xl">📅</span>
              <time>{post.date}</time>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <span className="text-xl">⏱️</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Excerpt */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 mb-8 border border-indigo-100">
          <p className="text-lg text-gray-700 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
          <div className="prose prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-gray-900
            prose-h1:text-4xl prose-h1:mb-6 prose-h1:mt-8 prose-h1:text-indigo-600
            prose-h2:text-3xl prose-h2:mb-4 prose-h2:mt-8 prose-h2:text-purple-600
            prose-h3:text-2xl prose-h3:mb-3 prose-h3:mt-6 prose-h3:text-indigo-500
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
            prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:text-indigo-700
            prose-strong:text-gray-900 prose-strong:font-bold
            prose-ul:my-4 prose-li:text-gray-700 prose-li:my-2
            prose-ol:my-4
            prose-code:bg-indigo-50 prose-code:text-indigo-700 prose-code:px-2 prose-code:py-1 prose-code:rounded
            prose-pre:bg-gray-900 prose-pre:text-gray-100
            prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50 prose-blockquote:p-4
          ">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Found this guide helpful?</h3>
          <p className="mb-6 text-white/90">
            Check out our other guides for more tips and strategies!
          </p>
          <Link 
            href="/guides"
            className="inline-block bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            📚 Browse All Guides
          </Link>
        </div>
      </article>
    </div>
  )
}

