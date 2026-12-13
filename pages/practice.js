import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { getRandomExercises } from '@/data/exercises'
import ExerciseCard from '@/components/exercise-card'
import { Brain } from 'lucide-react'

export default function PracticePage() {
  const [theme, setTheme] = useState('light')
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [started, setStarted] = useState(false)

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

  const startPractice = (count = 10) => {
    setQuestions(getRandomExercises(count))
    setCurrentIdx(0)
    setScore(0)
    setFinished(false)
    setStarted(true)
  }

  const handleAnswer = (correct) => {
    if (correct) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setStarted(false)
    setQuestions([])
    setCurrentIdx(0)
    setScore(0)
    setFinished(false)
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Brain size={28} className="text-german-red" />
          <div>
            <h1 className="text-3xl font-bold">Практика</h1>
            <p className="text-gray-500 dark:text-gray-400">Случайные вопросы из всех упражнений</p>
          </div>
        </div>

        {!started ? (
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h2 className="text-xl font-bold mb-2">Выберите количество вопросов</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Вопросы случайным образом берутся из всех наборов упражнений
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => startPractice(5)}
                className="bg-german-gold text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
              >
                5 вопросов
              </button>
              <button
                onClick={() => startPractice(10)}
                className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
              >
                10 вопросов
              </button>
              <button
                onClick={() => startPractice(20)}
                className="bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-700 transition"
              >
                20 вопросов
              </button>
            </div>
          </div>
        ) : finished ? (
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center animate-fade-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">
              {score === questions.length ? 'Идеально!' : score >= questions.length * 0.7 ? 'Отлично!' : 'Ещё поработать!'}
            </h2>
            <div className="flex items-center justify-center gap-4 my-6">
              <div>
                <p className="text-4xl font-bold text-german-red">{score}</p>
                <p className="text-sm text-gray-500">правильных</p>
              </div>
              <div className="text-gray-300 dark:text-gray-600 text-2xl">/</div>
              <div>
                <p className="text-4xl font-bold">{questions.length}</p>
                <p className="text-sm text-gray-500">вопросов</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => startPractice(questions.length)}
                className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
              >
                Ещё раз
              </button>
              <button
                onClick={handleRestart}
                className="border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Меню
              </button>
            </div>
          </div>
        ) : (
          <ExerciseCard
            question={questions[currentIdx]}
            questionNumber={currentIdx + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        )}
      </div>
    </Layout>
  )
}
