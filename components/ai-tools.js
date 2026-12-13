import { useState } from 'react'
import { checkGermanSentence, generateExercise, generateVocabQuiz } from '@/lib/ai'
import { vocabulary } from '@/data/vocabulary'
import { CheckCircle2, XCircle, Lightbulb, PenLine, Brain, BookOpen, ArrowRight, RefreshCw } from 'lucide-react'

// Writing Checker Component
export function WritingChecker() {
  const [sentence, setSentence] = useState('')
  const [result, setResult] = useState(null)

  const handleCheck = () => {
    if (!sentence.trim()) return
    const checkResult = checkGermanSentence(sentence)
    setResult(checkResult)
  }

  const handleClear = () => {
    setSentence('')
    setResult(null)
  }

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <PenLine size={24} className="text-german-red" />
        <h3 className="text-xl font-bold">Проверка предложения</h3>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Напишите предложение по-немецки — ИИ проверит грамматику
      </p>

      <textarea
        value={sentence}
        onChange={(e) => setSentence(e.target.value)}
        placeholder="Например: Ich lerne Deutsch und ich wohne in Berlin"
        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:border-german-red transition min-h-[100px] resize-none"
        rows={3}
      />

      <div className="flex gap-2 mt-3">
        <button
          onClick={handleCheck}
          disabled={!sentence.trim()}
          className="flex-1 bg-german-red text-white px-4 py-3 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={18} /> Проверить
        </button>
        <button
          onClick={handleClear}
          className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {result && (
        <div className="mt-4 space-y-3 animate-fade-in">
          {/* Score */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 dark:text-gray-400 w-24">Оценка:</span>
            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  result.score >= 80 ? 'bg-green-500' :
                  result.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${result.score}%` }}
              />
            </div>
            <span className={`text-sm font-bold w-12 text-right ${
              result.score >= 80 ? 'text-green-500' :
              result.score >= 60 ? 'text-yellow-500' : 'text-red-500'
            }`}>
              {result.score}%
            </span>
          </div>

          {/* Issues */}
          {result.issues.length > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-3">
              <p className="text-sm font-medium text-red-700 dark:text-red-300 mb-1">Ошибки:</p>
              {result.issues.map((issue, i) => (
                <p key={i} className="text-sm text-red-600 dark:text-red-400">{issue}</p>
              ))}
            </div>
          )}

          {/* Suggestions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">Подсказки:</p>
            {result.suggestions.map((s, i) => (
              <p key={i} className="text-sm text-blue-600 dark:text-blue-400">{s}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Smart Exercise Generator
export function SmartExercises() {
  const [level, setLevel] = useState('A1')
  const [exercise, setExercise] = useState(null)
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState(false)

  const generate = () => {
    const newExercise = generateExercise(level)
    setExercise(newExercise)
    setSelected(null)
    setChecked(false)
  }

  const handleCheck = () => {
    if (selected === null) return
    setChecked(true)
  }

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain size={24} className="text-german-gold" />
        <h3 className="text-xl font-bold">Умные упражнения</h3>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        ИИ генерирует уникальные упражнения под ваш уровень
      </p>

      {/* Level selector */}
      <div className="flex gap-2 mb-4">
        {['A1', 'A2', 'B1'].map(l => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              level === l
                ? 'bg-german-red text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {!exercise ? (
        <button
          onClick={generate}
          className="w-full bg-german-gold text-black px-4 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition flex items-center justify-center gap-2"
        >
          <RefreshCw size={18} /> Сгенерировать упражнение
        </button>
      ) : (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-german-gold/20 text-yellow-700 dark:text-yellow-300">
              {exercise.type === 'translate' ? 'Перевод' :
               exercise.type === 'article' ? 'Артикль' :
               exercise.type === 'conjugation' ? 'Спряжение' :
               exercise.type === 'case' ? 'Падеж' :
               exercise.type === 'wordOrder' ? 'Порядок слов' : 'Выбор'}
            </span>
            <button
              onClick={generate}
              className="text-sm text-gray-500 hover:text-german-red transition flex items-center gap-1"
            >
              <RefreshCw size={14} /> Другое
            </button>
          </div>

          <p className="font-medium mb-4">{exercise.prompt}</p>

          <div className="space-y-2 mb-4">
            {exercise.options?.map((option, i) => {
              let bgClass = 'border-gray-200 dark:border-gray-700 hover:border-german-red'
              if (checked) {
                if (option === exercise.answer) {
                  bgClass = 'border-green-500 bg-green-50 dark:bg-green-900/20'
                } else if (option === selected) {
                  bgClass = 'border-red-500 bg-red-50 dark:bg-red-900/20'
                }
              } else if (selected === option) {
                bgClass = 'border-german-red bg-red-50 dark:bg-red-900/20'
              }

              return (
                <button
                  key={i}
                  onClick={() => !checked && setSelected(option)}
                  disabled={checked}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 transition ${bgClass}`}
                >
                  <span className="font-medium">{option}</span>
                  {checked && option === exercise.answer && <CheckCircle2 size={18} className="text-green-500 float-right" />}
                  {checked && option === selected && option !== exercise.answer && <XCircle size={18} className="text-red-500 float-right" />}
                </button>
              )
            })}
          </div>

          {!checked ? (
            <button
              onClick={handleCheck}
              disabled={selected === null}
              className="w-full bg-german-red text-white px-4 py-3 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50 transition"
            >
              Проверить
            </button>
          ) : (
            <div className={`p-3 rounded-xl ${selected === exercise.answer ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'}`}>
              <p className="font-medium">
                {selected === exercise.answer ? '✅ Правильно!' : `❌ Неправильно. Правильный ответ: ${exercise.answer}`}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Vocabulary Quiz
export function VocabQuiz() {
  const [quiz, setQuiz] = useState(null)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const startQuiz = () => {
    const newQuiz = generateVocabQuiz(vocabulary, 8)
    setQuiz(newQuiz)
    setCurrentIdx(0)
    setSelected(null)
    setChecked(false)
    setScore(0)
    setFinished(false)
  }

  const handleCheck = () => {
    if (selected === null) return
    setChecked(true)
    if (selected === quiz[currentIdx].answer) {
      setScore(s => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIdx < quiz.length - 1) {
      setCurrentIdx(i => i + 1)
      setSelected(null)
      setChecked(false)
    } else {
      setFinished(true)
    }
  }

  if (!quiz) {
    return (
      <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={24} className="text-blue-500" />
          <h3 className="text-xl font-bold">Тест по словарю</h3>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Проверь свои знания слов — 8 случайных вопросов
        </p>
        <button
          onClick={startQuiz}
          className="w-full bg-blue-500 text-white px-4 py-3 rounded-xl font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
        >
          <ArrowRight size={18} /> Начать тест
        </button>
      </div>
    )
  }

  if (finished) {
    const percentage = Math.round((score / quiz.length) * 100)
    return (
      <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 text-center animate-fade-in">
        <div className="text-5xl mb-4">{percentage >= 80 ? '🏆' : percentage >= 60 ? '👍' : '📚'}</div>
        <h3 className="text-xl font-bold mb-2">
          {percentage >= 80 ? 'Отлично!' : percentage >= 60 ? 'Хорошо!' : 'Ещё поработать!'}
        </h3>
        <div className="flex items-center justify-center gap-4 my-4">
          <div>
            <p className="text-3xl font-bold text-german-red">{score}</p>
            <p className="text-sm text-gray-500">верных</p>
          </div>
          <div className="text-gray-300 text-xl">/</div>
          <div>
            <p className="text-3xl font-bold">{quiz.length}</p>
            <p className="text-sm text-gray-500">вопросов</p>
          </div>
        </div>
        <p className="text-lg font-medium mb-4">Точность: {percentage}%</p>
        <button
          onClick={startQuiz}
          className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
        >
          Ещё раз
        </button>
      </div>
    )
  }

  const current = quiz[currentIdx]

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={24} className="text-blue-500" />
        <h3 className="text-xl font-bold">Тест по словарю</h3>
        <span className="ml-auto text-sm text-gray-500">{currentIdx + 1} / {quiz.length}</span>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all"
          style={{ width: `${((currentIdx + 1) / quiz.length) * 100}%` }}
        />
      </div>

      <div className="text-center mb-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Что означает?</p>
        <p className="text-3xl font-bold">{current.prompt}</p>
        <p className="text-sm text-gray-400 mt-1">{current.pronunciation}</p>
      </div>

      <div className="space-y-2 mb-4">
        {current.options.map((option, i) => {
          let bgClass = 'border-gray-200 dark:border-gray-700 hover:border-blue-500'
          if (checked) {
            if (option === current.answer) {
              bgClass = 'border-green-500 bg-green-50 dark:bg-green-900/20'
            } else if (option === selected) {
              bgClass = 'border-red-500 bg-red-50 dark:bg-red-900/20'
            }
          } else if (selected === option) {
            bgClass = 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
          }

          return (
            <button
              key={i}
              onClick={() => !checked && setSelected(option)}
              disabled={checked}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition ${bgClass}`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {!checked ? (
        <button
          onClick={handleCheck}
          disabled={selected === null}
          className="w-full bg-blue-500 text-white px-4 py-3 rounded-xl font-semibold hover:bg-blue-600 disabled:opacity-50 transition"
        >
          Проверить
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full bg-german-red text-white px-4 py-3 rounded-xl font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
        >
          {currentIdx < quiz.length - 1 ? 'Следующий' : 'Завершить'} <ArrowRight size={18} />
        </button>
      )}
    </div>
  )
}
