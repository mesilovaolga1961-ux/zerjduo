import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Layout from '@/components/layout'
import { getPracticalExerciseById } from '@/data/practicalExercises'
import ExerciseCard from '@/components/exercise-card'
import { ArrowLeft } from 'lucide-react'

export default function PracticalExercisePage() {
  const router = useRouter()
  const { id } = router.query
  const [theme, setTheme] = useState('light')
  const [currentIdx, setCurrentIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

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

  const exercise = getPracticalExerciseById(id)

  const handleAnswer = (correct) => {
    if (correct) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (exercise && currentIdx < exercise.questions.length - 1) {
      setCurrentIdx(i => i + 1)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIdx(0)
    setScore(0)
    setFinished(false)
  }

  if (!exercise) {
    return (
      <Layout theme={theme} toggleTheme={toggleTheme}>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Упражнение не найдено</h1>
          <Link href="/exercises" className="text-german-red hover:underline">Вернуться</Link>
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

        <div className="mb-6">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{exercise.title}</h1>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              exercise.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
              : exercise.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
            }`}>
              {exercise.level}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{exercise.questions.length} вопросов</p>
        </div>

        {!finished ? (
          <ExerciseCard
            question={exercise.questions[currentIdx]}
            questionNumber={currentIdx + 1}
            totalQuestions={exercise.questions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        ) : (
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center animate-fade-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">
              {score === exercise.questions.length ? 'Идеально!' : score >= exercise.questions.length * 0.7 ? 'Отлично!' : 'Ещё поработать!'}
            </h2>
            <div className="flex items-center justify-center gap-4 my-6">
              <div>
                <p className="text-4xl font-bold text-german-red">{score}</p>
                <p className="text-sm text-gray-500">правильных</p>
              </div>
              <div className="text-gray-300 dark:text-gray-600 text-2xl">/</div>
              <div>
                <p className="text-4xl font-bold">{exercise.questions.length}</p>
                <p className="text-sm text-gray-500">вопросов</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleRestart}
                className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
              >
                Пройти ещё раз
              </button>
              <Link
                href="/practical"
                className="border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition text-center"
              >
                К урокам
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
