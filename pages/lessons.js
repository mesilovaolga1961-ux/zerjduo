import { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import LessonCard from '@/components/lesson-card'
import { lessons } from '@/data/lessons'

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

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Уроки</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {lessons.length} уроков от A1 до B1 — выбирай любой или иди по порядку
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {levels.map(level => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filter === level
                  ? 'bg-german-red text-white'
                  : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-german-red'
              }`}
            >
              {level === 'all' ? 'Все' : level}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
