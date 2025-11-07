export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                D
              </div>
              <span className="text-xl font-bold">DispatchGame.xyz</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your ultimate resource for Dispatch Game walkthroughs, guides, and tips. Master every chapter and unlock all achievements!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-indigo-300">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/guides" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                  <span>📚</span> All Guides
                </a>
              </li>
              <li>
                <a href="/guides/beginner-tips" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                  <span>💡</span> Beginner Tips
                </a>
              </li>
              <li>
                <a href="/guides/achievement-guide" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                  <span>🏆</span> Achievements
                </a>
              </li>
              <li>
                <a href="/guides/character-guide" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                  <span>👤</span> Characters
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-purple-300">About</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Community-driven guide for Dispatch Game players worldwide.
            </p>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                🌐
              </div>
              <div className="w-8 h-8 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                💬
              </div>
              <div className="w-8 h-8 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                📧
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-300 text-sm mb-2">
            &copy; 2025 DispatchGame.xyz - Unofficial fan guide for Dispatch Game
          </p>
          <p className="text-gray-400 text-xs">
            Not affiliated with AdHoc Studio or the official Dispatch Game. All game content and materials are trademarks and copyrights of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  )
}

