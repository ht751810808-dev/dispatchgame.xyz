import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform shadow-md">
            D
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            DispatchGame.xyz
          </span>
        </Link>
        <ul className="flex gap-8">
          <li>
            <Link href="/" className="flex items-center gap-2 font-semibold text-gray-700 hover:text-indigo-600 transition-colors">
              <span className="text-lg">🏠</span>
              Home
            </Link>
          </li>
          <li>
            <Link href="/guides" className="flex items-center gap-2 font-semibold text-gray-700 hover:text-purple-600 transition-colors">
              <span className="text-lg">📚</span>
              Guides
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

