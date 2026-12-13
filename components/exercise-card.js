import { useState } from 'react'
import { CheckCircle2, XCircle, Lightbulb, ArrowRight } from 'lucide-react'

export default function ExerciseCard({ question, questionNumber, totalQuestions, onAnswer, onNext }) {
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(false)

  const handleCheck = () => {
    if (selected === null) return
    const isCorrect = selected === question.answer
    setCorrect(isCorrect)
    setChecked(true)
    onAnswer?.(isCorrect)
  }

  const handleNext = () => {
    setSelected(null)
    setChecked(false)
    setCorrect(false)
    onNext?.()
  }

  const typeLabels = {
    translate: 'Перевод',
    choice: 'Выбор',
    article: 'Артикль',
    conjugation: 'Спряжение',
    case: 'Падеж',
    fill: 'Пропуск',
    wordOrder: 'Порядок слов',
    matching: 'Соответствие',
  }

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Вопрос {questionNumber} из {totalQuestions}
        </span>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-german-gold/20 text-yellow-700 dark:text-yellow-300">
          {typeLabels[question.type] || question.type}
        </span>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
        <div
          className="bg-german-red h-2 rounded-full transition-all duration-300"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      <p className="text-lg font-medium mb-6">{question.prompt}</p>

      <div className="space-y-3 mb-6">
        {question.options?.map((option, i) => {
          let bgClass = 'border-gray-200 dark:border-gray-700 hover:border-german-red dark:hover:border-german-red'
          if (checked) {
            if (option === question.answer) {
              bgClass = 'border-green-500 bg-green-50 dark:bg-green-900/20 dark:border-green-500'
            } else if (option === selected && !correct) {
              bgClass = 'border-red-500 bg-red-50 dark:bg-red-900/20 dark:border-red-500'
            } else {
              bgClass = 'border-gray-200 dark:border-gray-700 opacity-50'
            }
          } else if (selected === option) {
            bgClass = 'border-german-red bg-red-50 dark:bg-red-900/20 dark:border-german-red'
          }

          return (
            <button
              key={i}
              onClick={() => !checked && setSelected(option)}
              disabled={checked}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 transition flex items-center gap-3 ${bgClass}`}
            >
              <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{option}</span>
              {checked && option === question.answer && <CheckCircle2 size={20} className="text-green-500" />}
              {checked && option === selected && !correct && <XCircle size={20} className="text-red-500" />}
            </button>
          )
        })}
      </div>

      {question.hint && (
        <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4">
          <Lightbulb size={16} className="flex-shrink-0 mt-0.5 text-german-gold" />
          <span>{question.hint}</span>
        </div>
      )}

      {!checked ? (
        <button
          onClick={handleCheck}
          disabled={selected === null}
          className="w-full bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Проверить
        </button>
      ) : (
        <div>
          <div className={`flex items-center gap-2 mb-4 p-3 rounded-xl ${
            correct ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
          }`}>
            {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
            <span className="font-medium">
              {correct ? 'Правильно!' : `Неправильно. Правильный ответ: ${question.answer}`}
            </span>
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-german-gold text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition flex items-center justify-center gap-2"
          >
            {questionNumber < totalQuestions ? 'Следующий вопрос' : 'Завершить'}
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
