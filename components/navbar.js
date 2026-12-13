import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { Menu, X, Sun, Moon, BookOpen, GraduationCap, Library, Brain, Mic, Info, Plane, Sparkles } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Главная', icon: BookOpen },
  { href: '/lessons', label: 'Уроки', icon: GraduationCap },
  { href: '/practical', label: 'Для переезда', icon: Plane },
  { href: '/exercises', label: 'Письмо', icon: Brain },
  { href: '/speaking', label: 'Говорение', icon: Mic },
  { href: '/ai', label: 'ИИ-помощник', icon: Sparkles },
  { href: '/vocabulary', label: 'Словарь', icon: Library },
  { href: '/grammar', label: 'Грамматика', icon: Brain },
  { href: '/profile', label: 'О курсе', icon: Info },
]

export default function Navbar({ theme, toggleTheme }) {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="bg-white dark:bg-german-dark border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-german-red">Deutsch</span>
          <span className="text-german-gold">Pro</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const Icon = item.icon
            const active = router.pathname === item.href ||
              (item.href !== '/' && router.pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-german-red text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} className="text-german-gold" /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-german-dark animate-fade-in max-h-[70vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon
              const active = router.pathname === item.href ||
                (item.href !== '/' && router.pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-german-red text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/practice"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium bg-german-gold text-black hover:bg-yellow-400 transition"
            >
              <Brain size={18} />
              Смешанная практика
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
