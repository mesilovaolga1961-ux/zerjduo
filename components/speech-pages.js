import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { speechExercises, getSpeechExerciseById, getRandomSpeechExercises } from '@/data/speechExercises'
import { practicalSpeechExercises, getPracticalSpeechById } from '@/data/practicalSpeech'
import SpeechExercise from '@/components/speech-exercise'
import { Mic, ChevronRight, Volume2, Plane } from 'lucide-react'
import { isSpeechRecognitionSupported, speakGerman } from '@/lib/speech'

// List all speech exercise sets
export function SpeechExercisesList() {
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

  const supported = isSpeechRecognitionSupported()

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Mic size={28} className="text-german-red" />
          <h1 className="text-3xl font-bold">Говорение</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Произносите немецкие фразы вслух — сайт проверит вашу речь
        </p>

        {!supported && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-xl p-4 mb-6">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              ⚠️ Распознавание речи не поддерживается в этом браузере. Рекомендуем <strong>Google Chrome</strong> или <strong>Microsoft Edge</strong>.
            </p>
          </div>
        )}

        {/* Quick practice */}
        <div className="bg-gradient-to-r from-german-red to-red-700 text-white rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-bold mb-2">Быстрая практика</h2>
          <p className="text-white/80 mb-4">Случайные вопросы на произношение</p>
          <div className="flex flex-wrap gap-3">
            {[5, 10, 15].map(n => (
              <Link
                key={n}
                href={`/speaking?count=${n}`}
                className="bg-white/20 backdrop-blur px-4 py-2 rounded-xl font-medium hover:bg-white/30 transition"
              >
                {n} вопросов
              </Link>
            ))}
          </div>
        </div>

        {/* Practical speech sets */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Plane size={20} className="text-german-gold" />
            Для переезда в Германию
          </h2>
          <div className="space-y-4">
            {practicalSpeechExercises.map(ex => (
              <Link
                key={ex.id}
                href={`/speaking/${ex.id}`}
                className="flex items-center justify-between p-5 bg-white dark:bg-german-card rounded-2xl border border-german-gold/30 card-hover group hover:border-german-gold"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-german-gold/10 dark:bg-german-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mic size={24} className="text-german-gold" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold group-hover:text-german-gold transition">{ex.title}</h2>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        ex.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : ex.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      }`}>
                        {ex.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{ex.questions.length} фраз</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400 group-hover:text-german-gold transition" />
              </Link>
            ))}
          </div>
        </div>

        {/* Basic exercise sets */}
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Mic size={20} className="text-german-red" />
          Базовые фразы
        </h2>
        <div className="space-y-4">
          {speechExercises.map(ex => (
            <Link
              key={ex.id}
              href={`/speaking/${ex.id}`}
              className="flex items-center justify-between p-5 bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 card-hover group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-german-red/10 dark:bg-german-red/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mic size={24} className="text-german-red" />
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
                  <p className="text-sm text-gray-500 dark:text-gray-400">{ex.questions.length} фраз</p>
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

// Single speech exercise page
export function SpeechExercisePage({ exerciseId }) {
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

  const exercise = getSpeechExerciseById(exerciseId) || getPracticalSpeechById(exerciseId)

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
          <Link href="/speaking" className="text-german-red hover:underline">Вернуться</Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/speaking" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-german-red mb-6">
          ← Все упражнения на произношение
        </Link>

        <div className="mb-6">
          <div className="flex items-center gap-2">
            <Mic size={24} className="text-german-red" />
            <h1 className="text-2xl font-bold">{exercise.title}</h1>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              exercise.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
              : exercise.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
            }`}>
              {exercise.level}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{exercise.questions.length} фраз</p>
        </div>

        {!finished ? (
          <SpeechExercise
            question={exercise.questions[currentIdx]}
            questionNumber={currentIdx + 1}
            totalQuestions={exercise.questions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        ) : (
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center animate-fade-in">
            <div className="text-6xl mb-4">🎤</div>
            <h2 className="text-2xl font-bold mb-2">
              {score === exercise.questions.length ? 'Идеально!' : score >= exercise.questions.length * 0.7 ? 'Отлично!' : 'Ещё поработать!'}
            </h2>
            <div className="flex items-center justify-center gap-4 my-6">
              <div>
                <p className="text-4xl font-bold text-german-red">{score}</p>
                <p className="text-sm text-gray-500">верных</p>
              </div>
              <div className="text-gray-300 dark:text-gray-600 text-2xl">/</div>
              <div>
                <p className="text-4xl font-bold">{exercise.questions.length}</p>
                <p className="text-sm text-gray-500">фраз</p>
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
                href="/speaking"
                className="border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition text-center"
              >
                Другие упражнения
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

// Random practice mode
export function SpeakingPracticePage() {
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

    // Check for count param
    const params = new URLSearchParams(window.location.search)
    const count = parseInt(params.get('count')) || 10
    setQuestions(getRandomSpeechExercises(count))
    setStarted(true)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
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
    setCurrentIdx(0)
    setScore(0)
    setFinished(false)
  }

  if (!started || questions.length === 0) return null

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/speaking" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-german-red mb-6">
          ← Все упражнения на произношение
        </Link>

        <div className="flex items-center gap-2 mb-6">
          <Mic size={24} className="text-german-red" />
          <h1 className="text-2xl font-bold">Практика произношения</h1>
        </div>

        {!finished ? (
          <SpeechExercise
            question={questions[currentIdx]}
            questionNumber={currentIdx + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        ) : (
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center animate-fade-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">
              {score === questions.length ? 'Идеально!' : score >= questions.length * 0.7 ? 'Отлично!' : 'Ещё поработать!'}
            </h2>
            <div className="flex items-center justify-center gap-4 my-6">
              <div>
                <p className="text-4xl font-bold text-german-red">{score}</p>
                <p className="text-sm text-gray-500">верных</p>
              </div>
              <div className="text-gray-300 dark:text-gray-600 text-2xl">/</div>
              <div>
                <p className="text-4xl font-bold">{questions.length}</p>
                <p className="text-sm text-gray-500">фраз</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleRestart}
                className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
              >
                Ещё раз
              </button>
              <Link
                href="/speaking"
                className="border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition text-center"
              >
                Меню
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
