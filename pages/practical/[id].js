import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Layout from '@/components/layout'
import { getPracticalLessonById } from '@/data/practicalLessons'
import { practicalContent } from '@/data/practicalContent'
import { getPracticalExerciseById } from '@/data/practicalExercises'
import { ArrowLeft, BookOpen, ChevronRight, Play, Mic } from 'lucide-react'

export default function PracticalLessonPage() {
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

  const lesson = getPracticalLessonById(id)
  const content = practicalContent[id]

  if (!lesson) {
    return (
      <Layout theme={theme} toggleTheme={toggleTheme}>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Урок не найден</h1>
          <Link href="/practical" className="text-german-gold hover:underline">Вернуться к урокам</Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/practical" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-german-gold mb-6">
          <ArrowLeft size={16} /> Практические уроки
        </Link>

        <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="bg-gradient-to-r from-german-gold to-yellow-500 text-black p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{lesson.icon}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                lesson.level === 'A1' ? 'bg-green-500 text-white' : lesson.level === 'A2' ? 'bg-yellow-600 text-white' : 'bg-red-500 text-white'
              }`}>
                {lesson.level}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>
            <p className="text-black/70 mt-1">{lesson.titleDe}</p>
          </div>

          <div className="p-6">
            <p className="text-gray-600 dark:text-gray-300 mb-6">{lesson.description}</p>

            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-german-gold" />
              Темы урока
            </h2>
            <div className="space-y-2 mb-8">
              {lesson.topics.map((topic, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-german-gold text-black text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm">{topic}</span>
                </div>
              ))}
            </div>

            {/* Theory content */}
            {content && content.theory && (
              <>
                <h2 className="font-bold text-lg mb-4">Теория</h2>
                <div
                  className="prose prose-sm dark:prose-invert max-w-none mb-8"
                  dangerouslySetInnerHTML={{ __html: content.theory }}
                />
              </>
            )}

            {/* Related exercises */}
            {content && content.exercises && content.exercises.length > 0 && (
              <>
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Play size={20} className="text-german-red" />
                  Упражнения
                </h2>
                <div className="space-y-3 mb-6">
                  {content.exercises.map(exId => {
                    const ex = getPracticalExerciseById(exId)
                    if (!ex) return null
                    return (
                      <Link
                        key={exId}
                        href={`/practical-exercises/${exId}`}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition group"
                      >
                        <div>
                          <p className="font-medium group-hover:text-german-red transition">{ex.title}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{ex.questions.length} вопросов</p>
                        </div>
                        <ChevronRight size={20} className="text-gray-400 group-hover:text-german-red transition" />
                      </Link>
                    )
                  })}
                </div>
              </>
            )}

            {/* Related speech exercises */}
            {content && content.speech && content.speech.length > 0 && (
              <>
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Mic size={20} className="text-blue-500" />
                  Говорение
                </h2>
                <div className="space-y-3 mb-6">
                  {content.speech.map(spId => (
                    <Link
                      key={spId}
                      href={`/speaking/${spId}`}
                      className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition group"
                    >
                      <div>
                        <p className="font-medium group-hover:text-blue-600 transition">Практика произношения</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Говорите фразы вслух</p>
                      </div>
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-blue-500 transition" />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
