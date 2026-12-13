import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { practicalLessons } from '@/data/practicalLessons'
import { practicalExercises } from '@/data/practicalExercises'
import { ChevronRight, Home, Plane } from 'lucide-react'

export default function PracticalLessonsPage() {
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
  const filtered = filter === 'all' ? practicalLessons : practicalLessons.filter(l => l.level === filter)

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Plane size={28} className="text-german-gold" />
          <h1 className="text-3xl font-bold">Практический немецкий</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {practicalLessons.length} уроков для переезда и жизни в Германии — жильё, работа, врач, магазин
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {levels.map(level => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filter === level
                  ? 'bg-german-gold text-black'
                  : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-german-gold'
              }`}
            >
              {level === 'all' ? 'Все' : level}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(lesson => (
            <Link
              key={lesson.id}
              href={`/practical/${lesson.id}`}
              className="card-hover bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 cursor-pointer transition hover:border-german-gold dark:hover:border-german-gold group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{lesson.icon}</span>
                <ChevronRight size={20} className="text-gray-400 group-hover:text-german-gold transition" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  lesson.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                  : lesson.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                  : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                }`}>
                  {lesson.level}
                </span>
              </div>

              <h3 className="font-semibold text-lg mb-1">{lesson.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{lesson.titleDe}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{lesson.description}</p>

              <div className="mt-4 flex flex-wrap gap-1">
                {lesson.topics.slice(0, 3).map((topic, i) => (
                  <span key={i} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-400">
                    {topic}
                  </span>
                ))}
                {lesson.topics.length > 3 && (
                  <span className="text-xs text-gray-400 px-1">+{lesson.topics.length - 3}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}
