import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, BookOpen, GraduationCap, Library, Brain, Mic, Info, Plane, Sparkles } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Главная', icon: BookOpen },
  { href: '/lessons', label: 'Уроки', icon: GraduationCap },
  { href: '/practical', label: 'Для переезда', icon: Plane },
  { href: '/exercises', label: 'Письмо', icon: Brain },
  { href: '/speaking', label: 'Говорение', icon: Mic },
  { href: '/ai', label: 'ИИ', icon: Sparkles },
  { href: '/vocabulary', label: 'Словарь', icon: Library },
  { href: '/grammar', label: 'Грамматика', icon: Brain },
  { href: '/profile', label: 'О курсе', icon: Info },
]

export default function Navbar({ theme, toggleTheme }) {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [router.pathname])

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass shadow-lg shadow-black/5 dark:shadow-black/20' 
        : 'bg-white/80 dark:bg-german-dark/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-german-red to-german-gold flex items-center justify-center shadow-lg shadow-german-red/25 group-hover:shadow-german-red/40 transition-all duration-300 group-hover:scale-110">
              <span className="text-white font-black text-lg">D</span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-german-dark animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl leading-none">
              <span className="text-german-red">Deutsch</span>
              <span className="text-german-gold">Pro</span>
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium tracking-wider uppercase">A1 → B1</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map(item => {
            const Icon = item.icon
            const active = router.pathname === item.href ||
              (item.href !== '/' && router.pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link flex items-center gap-1.5 ${
                  active
                    ? 'bg-german-red/10 dark:bg-german-red/20 text-german-red active'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
              >
                <Icon size={15} className={active ? 'text-german-red' : ''} />
                <span className="hidden xl:inline">{item.label}</span>
                <span className="xl:hidden">{item.label.split(' ')[0]}</span>
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="relative w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300 flex items-center justify-center group"
            aria-label="Toggle theme"
          >
            <div className="relative w-5 h-5">
              <Sun 
                size={20} 
                className={`absolute inset-0 text-german-gold transition-all duration-500 ${
                  theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
                }`} 
              />
              <Moon 
                size={20} 
                className={`absolute inset-0 text-blue-500 transition-all duration-500 ${
                  theme === 'dark' ? '-rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`} 
              />
            </div>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
            aria-label="Menu"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Menu 
                size={20} 
                className={`absolute transition-all duration-300 ${
                  mobileOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`} 
              />
              <X 
                size={20} 
                className={`absolute transition-all duration-300 ${
                  mobileOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                }`} 
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
        mobileOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="glass border-t border-gray-200/50 dark:border-gray-700/50 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1.5">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const active = router.pathname === item.href ||
                (item.href !== '/' && router.pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 animate-fade-in stagger-${index + 1} ${
                    active
                      ? 'bg-gradient-to-r from-german-red to-red-600 text-white shadow-lg shadow-german-red/25'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    active ? 'bg-white/20' : 'bg-gray-100 dark:bg-white/5'
                  }`}>
                    <Icon size={16} />
                  </div>
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/practice"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium bg-gradient-to-r from-german-gold to-yellow-500 text-black hover:shadow-lg hover:shadow-german-gold/25 transition-all duration-300 animate-fade-in stagger-7 mt-2"
            >
              <div className="w-8 h-8 rounded-lg bg-black/10 flex items-center justify-center">
                <Brain size={16} />
              </div>
              Смешанная практика
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
