import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { lessons } from '@/data/lessons'
import { practicalLessons } from '@/data/practicalLessons'
import { exercises } from '@/data/exercises'
import { practicalExercises } from '@/data/practicalExercises'
import { vocabulary } from '@/data/vocabulary'
import { allPracticalVocabulary } from '@/data/practicalVocabulary'
import { grammarTopics } from '@/data/grammar'
import { speechExercises } from '@/data/speechExercises'
import { practicalSpeechExercises } from '@/data/practicalSpeech'
import { BookOpen, Brain, Library, GraduationCap, ArrowRight, Mic, Home as HomeIcon, Plane, Sparkles, ChevronRight, Star, Zap, Globe } from 'lucide-react'

export default function Home() {
  const [theme, setTheme] = useState('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light'
    setTheme(saved)
    if (saved === 'dark') document.documentElement.classList.add('dark')
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
  }

  const totalQuestions = exercises.reduce((sum, ex) => sum + ex.questions.length, 0) +
    practicalExercises.reduce((sum, ex) => sum + ex.questions.length, 0)
  const totalSpeech = speechExercises.reduce((sum, ex) => sum + ex.questions.length, 0) +
    practicalSpeechExercises.reduce((sum, ex) => sum + ex.questions.length, 0)
  const totalWords = vocabulary.length + allPracticalVocabulary.length

  if (!mounted) return null

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-900 dark:to-black">
        {/* Animated background */}
        <div className="absolute inset-0 bg-mesh opacity-40" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-german-red/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-german-gold/15 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        </div>

        {/* Floating elements */}
        <div className="absolute top-16 right-20 text-6xl opacity-20 animate-float hidden lg:block" style={{ animationDelay: '0.5s' }}>🇩🇪</div>
        <div className="absolute bottom-20 left-20 text-5xl opacity-15 animate-float-slow hidden lg:block">📚</div>
        <div className="absolute top-40 left-1/4 text-4xl opacity-10 animate-float hidden lg:block" style={{ animationDelay: '2s' }}>🎯</div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm text-white/90 mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span>Бесплатный курс немецкого языка</span>
              <span className="text-german-gold">★</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1] animate-fade-in-up">
              Немецкий{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-german-gold via-yellow-400 to-german-gold bg-clip-text text-transparent animate-gradient">
                  для жизни
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                  <path d="M2 6C50 2 150 2 198 6" stroke="url(#underline)" strokeWidth="3" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="underline" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#F59E0B"/>
                      <stop offset="1" stopColor="#DC2626"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />
              в Германии 🇩🇪
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl animate-fade-in stagger-2 leading-relaxed">
              От базовых фраз до <span className="text-german-gold font-semibold">поиска жилья, работы</span> и 
              общения с врачом. С <span className="text-blue-400 font-semibold">распознаванием речи</span> и 
              <span className="text-purple-400 font-semibold"> ИИ-помощником</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in stagger-3">
              <Link
                href="/lessons"
                className="group relative bg-gradient-to-r from-german-red to-red-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-german-red/30 hover:shadow-german-red/50 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <BookOpen size={22} className="relative z-10" />
                <span className="relative z-10">Начать курс</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/practical"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                <Plane size={22} />
                Для переезда
              </Link>
              <Link
                href="/speaking"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                <Mic size={22} />
                Говорить
              </Link>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H0Z" fill="currentColor" className="text-white dark:text-[#0f0f23]"/>
          </svg>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {[
            { value: lessons.length + practicalLessons.length, label: 'уроков', icon: BookOpen, color: 'from-german-red to-red-600' },
            { value: totalQuestions, label: 'упражнений', icon: Brain, color: 'from-german-gold to-yellow-600' },
            { value: totalSpeech, label: 'фраз на говорение', icon: Mic, color: 'from-blue-500 to-blue-700' },
            { value: totalWords, label: 'слов', icon: Library, color: 'from-purple-500 to-purple-700' },
            { value: grammarTopics.length, label: 'тем грамматики', icon: GraduationCap, color: 'from-emerald-500 to-emerald-700' },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div 
                key={i} 
                className="bg-white dark:bg-german-card rounded-2xl border border-gray-100 dark:border-gray-700/50 p-4 md:p-5 text-center hover-lift animate-fade-in-up stagger-${i+1} shadow-lg shadow-black/5 dark:shadow-black/20"
              >
                <div className={`w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>
                <p className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Всё для изучения немецкого</h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">Выбери свой путь — от теории до практики</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Lessons */}
          <Link href="/lessons" className="group relative bg-white dark:bg-german-card rounded-3xl border border-gray-100 dark:border-gray-700/50 p-7 overflow-hidden hover-lift animate-fade-in-up">
            <div className="absolute top-0 right-0 w-32 h-32 bg-german-red/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-german-red to-red-600 flex items-center justify-center shadow-lg shadow-german-red/25 mb-4 group-hover:scale-110 transition-transform">
                <BookOpen size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-german-red transition-colors">Базовый курс</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{lessons.length} уроков от A1 до B1</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Алфавит, глаголы, падежи, времена — с подробными таблицами и объяснениями.
              </p>
              <div className="mt-4 flex items-center gap-1 text-german-red font-medium text-sm group-hover:gap-2 transition-all">
                Перейти <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* Practical */}
          <Link href="/practical" className="group relative bg-gradient-to-br from-german-gold to-yellow-500 text-black rounded-3xl p-7 overflow-hidden hover-lift animate-fade-in-up stagger-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="absolute top-4 right-4 text-5xl opacity-20 group-hover:scale-110 transition-transform">🏠</div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                <Plane size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Для переезда</h3>
              <p className="text-sm text-black/60 mb-3">{practicalLessons.length} практических уроков</p>
              <p className="text-black/70 text-sm leading-relaxed">
                Жильё, прописка, работа, врач, магазин — всё для жизни в Германии.
              </p>
              <div className="mt-4 flex items-center gap-1 font-medium text-sm group-hover:gap-2 transition-all">
                Начать <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* Speaking */}
          <Link href="/speaking" className="group relative bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-3xl p-7 overflow-hidden hover-lift animate-fade-in-up stagger-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="absolute top-4 right-4 text-5xl opacity-20 group-hover:scale-110 transition-transform">🎤</div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                <Mic size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Говорение</h3>
              <p className="text-sm text-blue-100 mb-3">{totalSpeech} фраз с проверкой речи</p>
              <p className="text-blue-100 text-sm leading-relaxed">
                Произносите фразы вслух — сайт распознаёт вашу речь и покажет точность.
              </p>
              <div className="mt-4 flex items-center gap-1 font-medium text-sm group-hover:gap-2 transition-all">
                Начать говорить <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* AI Assistant */}
          <Link href="/ai" className="group relative bg-gradient-to-br from-purple-500 to-indigo-700 text-white rounded-3xl p-7 overflow-hidden hover-lift animate-fade-in-up stagger-3">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="absolute top-4 right-4 text-5xl opacity-20 group-hover:scale-110 transition-transform">🤖</div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                <Sparkles size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">ИИ-помощник</h3>
              <p className="text-sm text-purple-100 mb-3">Чат, проверка, тесты</p>
              <p className="text-purple-100 text-sm leading-relaxed">
                Общайся с ИИ по-немецки, проверяй предложения, решай упражнения.
              </p>
              <div className="mt-4 flex items-center gap-1 font-medium text-sm group-hover:gap-2 transition-all">
                Открыть <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* Exercises */}
          <Link href="/exercises" className="group relative bg-white dark:bg-german-card rounded-3xl border border-gray-100 dark:border-gray-700/50 p-7 overflow-hidden hover-lift animate-fade-in-up stagger-4">
            <div className="absolute top-0 right-0 w-32 h-32 bg-german-gold/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-german-gold to-yellow-600 flex items-center justify-center shadow-lg shadow-german-gold/25 mb-4 group-hover:scale-110 transition-transform">
                <Brain size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-german-gold transition-colors">Упражнения</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{totalQuestions} заданий</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Переводы, артикли, спряжение, падежи — мгновенная проверка ответов.
              </p>
              <div className="mt-4 flex items-center gap-1 text-german-gold font-medium text-sm group-hover:gap-2 transition-all">
                Перейти <ArrowRight size={16} />
              </div>
            </div>
          </Link>

          {/* Vocabulary */}
          <Link href="/vocabulary" className="group relative bg-white dark:bg-german-card rounded-3xl border border-gray-100 dark:border-gray-700/50 p-7 overflow-hidden hover-lift animate-fade-in-up stagger-5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/25 mb-4 group-hover:scale-110 transition-transform">
                <Library size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-500 transition-colors">Словарь</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{totalWords} слов</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Слова с артиклями, произношением, флеш-карточками и примерами.
              </p>
              <div className="mt-4 flex items-center gap-1 text-purple-500 font-medium text-sm group-hover:gap-2 transition-all">
                Перейти <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Levels Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="text-center mb-10">
          <h2 className="section-title">Уровни курса</h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">От начинающего до уверенного уровня</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              level: 'A1',
              title: 'Начальный',
              color: 'from-emerald-400 to-emerald-600',
              bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
              borderColor: 'border-emerald-200 dark:border-emerald-800',
              items: ['Приветствия и числа', 'Семья и еда', 'Настоящее время', 'Покупки и транспорт'],
              icon: '🌱',
            },
            {
              level: 'A2',
              title: 'Предсредний',
              color: 'from-amber-400 to-amber-600',
              bgColor: 'bg-amber-50 dark:bg-amber-900/20',
              borderColor: 'border-amber-200 dark:border-amber-800',
              items: ['Nominativ / Akkusativ / Dativ', 'Perfekt и Präteritum', 'Поиск жилья и прописка', 'Врач и телефон'],
              icon: '🌿',
            },
            {
              level: 'B1',
              title: 'Средний',
              color: 'from-rose-400 to-rose-600',
              bgColor: 'bg-rose-50 dark:bg-rose-900/20',
              borderColor: 'border-rose-200 dark:border-rose-800',
              items: ['Konjunktiv II', 'Относительные предложения', 'Работа и собеседование', 'Госучреждения'],
              icon: '🌳',
            },
          ].map((lvl, i) => (
            <div 
              key={lvl.level} 
              className={`${lvl.bgColor} ${lvl.borderColor} border rounded-3xl p-6 hover-lift animate-fade-in-up stagger-${i + 1}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{lvl.icon}</span>
                <div>
                  <span className={`inline-block text-xs font-black px-3 py-1 rounded-full bg-gradient-to-r ${lvl.color} text-white mb-1`}>
                    {lvl.level}
                  </span>
                  <h3 className="font-bold text-lg">{lvl.title}</h3>
                </div>
              </div>
              <ul className="space-y-2">
                {lvl.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-german-red to-german-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-900 dark:to-black rounded-3xl p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-mesh opacity-30" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-german-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-german-gold/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
                Как учить немецкий с{' '}
                <span className="bg-gradient-to-r from-german-red to-german-gold bg-clip-text text-transparent">
                  DeutschPro
                </span>
              </h2>
              <p className="text-gray-400 text-lg">4 простых шага к свободному немецкому</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '01', icon: '📚', title: 'Читай урок', desc: 'Подробные объяснения с таблицами на русском' },
                { step: '02', icon: '🧠', title: 'Решай упражнения', desc: 'Мгновенная проверка ответов и объяснения' },
                { step: '03', icon: '🎤', title: 'Говори', desc: 'Проверка произношения через микрофон' },
                { step: '04', icon: '🔄', title: 'Повторяй', desc: 'Флеш-карточки и ИИ-тесты для закрепления' },
              ].map((item, i) => (
                <div key={i} className="relative group animate-fade-in-up stagger-${i+1}">
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center w-20 h-20 mb-4">
                      <div className="absolute inset-0 bg-gradient-to-br from-german-red/20 to-german-gold/20 rounded-2xl rotate-45 group-hover:rotate-[60deg] transition-transform duration-500" />
                      <span className="relative text-4xl">{item.icon}</span>
                      <span className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-german-red to-german-gold rounded-full flex items-center justify-center text-white text-xs font-black">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 mb-8">
        <div className="relative bg-gradient-to-r from-german-red via-red-600 to-german-gold rounded-3xl p-8 md:p-12 overflow-hidden animate-gradient">
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-10 right-10 text-8xl opacity-10 animate-float">🇩🇪</div>
          
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Готовы начать? 🚀
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Присоединяйся к тысячам людей, которые учат немецкий бесплатно и без ограничений!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/lessons"
                className="bg-white text-german-red px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                <BookOpen size={22} />
                Начать бесплатно
              </Link>
              <Link
                href="/ai"
                className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                <Sparkles size={22} />
                Попробовать ИИ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
