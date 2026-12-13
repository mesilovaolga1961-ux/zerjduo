import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Layout from '@/components/layout'
import { getLessonById } from '@/data/lessons'
import { exercises } from '@/data/exercises'
import { ArrowLeft, BookOpen, ChevronRight, Play } from 'lucide-react'

export default function LessonPage() {
  const router = useRouter()
  const { id } = router.query
  const [theme, setTheme] = useState('light')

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

  const lesson = getLessonById(id)

  // Find related exercises
  const relatedExercises = exercises.filter(ex => ex.level === lesson?.level).slice(0, 3)

  if (!lesson) {
    return (
      <Layout theme={theme} toggleTheme={toggleTheme}>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Урок не найден</h1>
          <Link href="/lessons" className="text-german-red hover:underline">Вернуться к урокам</Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/lessons" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-german-red mb-6">
          <ArrowLeft size={16} /> Все уроки
        </Link>

        <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="bg-gradient-to-r from-german-red to-red-700 text-white p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{lesson.icon}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                lesson.level === 'A1' ? 'bg-green-500' : lesson.level === 'A2' ? 'bg-yellow-500' : 'bg-red-500'
              }`}>
                {lesson.level}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>
            <p className="text-white/80 mt-1">{lesson.titleDe}</p>
          </div>

          <div className="p-6">
            <p className="text-gray-600 dark:text-gray-300 mb-6">{lesson.description}</p>

            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-german-red" />
              Темы урока
            </h2>
            <div className="space-y-2 mb-8">
              {lesson.topics.map((topic, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-german-red text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm">{topic}</span>
                </div>
              ))}
            </div>

            {/* Related exercises */}
            {relatedExercises.length > 0 && (
              <>
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Play size={20} className="text-german-gold" />
                  Практика по этому уровню
                </h2>
                <div className="space-y-3 mb-6">
                  {relatedExercises.map(ex => (
                    <Link
                      key={ex.id}
                      href={`/exercises/${ex.id}`}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition group"
                    >
                      <div>
                        <p className="font-medium group-hover:text-german-red transition">{ex.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{ex.questions.length} вопросов</p>
                      </div>
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-german-red transition" />
                    </Link>
                  ))}
                </div>
              </>
            )}

            <Link
              href="/exercises"
              className="block w-full bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition text-center"
            >
              Все упражнения
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
