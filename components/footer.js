import Link from 'next/link'
import { Github, Heart, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
      <div className="absolute inset-0 bg-mesh opacity-30" />
      
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-german-red via-german-gold to-german-red" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-german-red to-german-gold flex items-center justify-center shadow-lg shadow-german-red/25 group-hover:scale-110 transition-transform">
                <span className="text-white font-black text-lg">D</span>
              </div>
              <div>
                <span className="font-extrabold text-xl text-white">
                  <span className="text-german-red">Deutsch</span>
                  <span className="text-german-gold">Pro</span>
                </span>
                <p className="text-xs text-gray-400 font-medium">Курс немецкого языка</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Полный курс немецкого языка от A1 до B1 с распознаванием речи, 
              ИИ-ассистентом и практическими уроками для переезда в Германию. 
              Изучай бесплатно и без ограничений! 🇩🇪
            </p>
            <div className="flex gap-3 mt-4">
              <a 
                href="https://github.com/mesilovaolga1961-ux/zerjduo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-german-red to-german-gold rounded-full" />
              Обучение
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/lessons', label: 'Уроки' },
                { href: '/practical', label: 'Для переезда' },
                { href: '/exercises', label: 'Упражнения' },
                { href: '/speaking', label: 'Говорение' },
                { href: '/grammar', label: 'Грамматика' },
              ].map(item => (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    className="text-gray-400 hover:text-german-gold text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-german-gold transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-german-red to-german-gold rounded-full" />
              Инструменты
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/ai', label: 'ИИ-помощник' },
                { href: '/vocabulary', label: 'Словарь' },
                { href: '/practice', label: 'Практика' },
                { href: '/speaking-practice', label: 'Произношение' },
                { href: '/profile', label: 'О курсе' },
              ].map(item => (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    className="text-gray-400 hover:text-german-gold text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-german-gold transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            © 2024 DeutschPro. Сделано с <Heart size={14} className="text-german-red animate-pulse" /> для изучающих немецкий
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Бесплатно навсегда
            </span>
            <span>•</span>
            <span>A1 → B1</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
