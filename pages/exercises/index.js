import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { exercises } from '@/data/exercises'
import { Brain, ChevronRight, BookOpen } from 'lucide-react'

export default function ExercisesPage() {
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
  const filtered = filter === 'all' ? exercises : exercises.filter(e => e.level === filter)
  const totalQuestions = filtered.reduce((sum, ex) => sum + ex.questions.length, 0)

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Brain size={28} className="text-german-red" />
          <h1 className="text-3xl font-bold">Упражнения</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {exercises.length} наборов • {totalQuestions} заданий для практики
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

        <div className="space-y-4">
          {filtered.map(ex => (
            <Link
              key={ex.id}
              href={`/exercises/${ex.id}`}
              className="flex items-center justify-between p-5 bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 card-hover group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-german-gold/10 dark:bg-german-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen size={24} className="text-german-gold" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold group-hover:text-german-red transition">{ex.title}</h2>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      ex.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : ex.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    }`}>
                      {ex.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{ex.questions.length} вопросов</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400 group-hover:text-german-red transition" />
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}
