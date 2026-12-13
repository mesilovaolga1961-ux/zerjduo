import { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import LessonCard from '@/components/lesson-card'
import { lessons } from '@/data/lessons'
import {
  FadeIn, StaggerContainer, StaggerItem, AnimatedCounter,
  motion, AnimatePresence
} from '@/components/motion'
import { GraduationCap, Filter, BookOpen } from 'lucide-react'

export default function LessonsPage() {
  const [theme, setTheme] = useState('light')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light'
    setTheme(saved)
    if (saved === 'dark') document.documentElement.classList.add('dark')
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
  }

  const levels = ['all', 'A1', 'A2', 'B1']
  const filtered = filter === 'all' ? lessons : lessons.filter(l => l.level === filter)

  const levelColors = {
    A1: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
    A2: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
    B1: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300',
  }

  const levelCounts = {
    A1: lessons.filter(l => l.level === 'A1').length,
    A2: lessons.filter(l => l.level === 'A2').length,
    B1: lessons.filter(l => l.level === 'B1').length,
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-900 dark:to-black">
        <div className="absolute inset-0 bg-mesh opacity-30" />
        <div className="absolute top-10 right-20 w-64 h-64 bg-german-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-64 h-64 bg-german-gold/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-german-red to-red-600 flex items-center justify-center shadow-lg shadow-german-red/25">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-white">Уроки</h1>
                <p className="text-gray-400 text-sm mt-1">
                  <AnimatedCounter value={lessons.length} duration={1} /> уроков от A1 до B1
                </p>
              </div>
            </div>
            <p className="text-gray-300 max-w-2xl leading-relaxed">
              Подробные объяснения грамматики, лексики и культуры на русском языке.
              Каждый урок содержит теорию, таблицы и примеры.
            </p>
          </FadeIn>

          {/* Level badges */}
          <FadeIn delay={0.3}>
            <div className="flex gap-3 mt-6">
              {Object.entries(levelCounts).map(([level, count]) => (
                <div key={level} className={`px-4 py-2 rounded-xl text-sm font-bold ${levelColors[level]}`}>
                  {level}: {count} уроков
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="currentColor" className="text-gray-50 dark:bg-german-dark" />
          </svg>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <FadeIn delay={0.2}>
          <div className="flex items-center gap-3 mb-6">
            <Filter size={18} className="text-gray-400" />
            <div className="flex flex-wrap gap-2">
              {levels.map(level => (
                <motion.button
                  key={level}
                  onClick={() => setFilter(level)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    filter === level
                      ? 'bg-gradient-to-r from-german-red to-red-600 text-white shadow-lg shadow-german-red/25'
                      : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-german-red hover:shadow-md'
                  }`}
                >
                  {level === 'all' ? `Все (${lessons.length})` : `${level} (${levelCounts[level] || 0})`}
                </motion.button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Lessons Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StaggerContainer staggerChildren={0.08} delayChildren={0.1}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(lesson => (
                  <StaggerItem key={lesson.id}>
                    <LessonCard lesson={lesson} />
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <FadeIn className="text-center py-20">
            <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">Нет уроков на этом уровне</p>
          </FadeIn>
        )}
      </div>
    </Layout>
  )
}
