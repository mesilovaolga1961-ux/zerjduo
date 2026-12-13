import { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import { lessons } from '@/data/lessons'
import { vocabulary } from '@/data/vocabulary'
import { exercises } from '@/data/exercises'
import { grammarTopics } from '@/data/grammar'

export default function ProfilePage() {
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

  const totalQuestions = exercises.reduce((sum, ex) => sum + ex.questions.length, 0)

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">О курсе</h1>

        <div className="bg-gradient-to-r from-german-red to-red-700 text-white rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">🇩🇪</span>
            <div>
              <h2 className="text-2xl font-bold">DeutschPro</h2>
              <p className="text-white/80">Курс немецкого языка от A1 до B1</p>
            </div>
          </div>
          <p className="text-white/90">
            Структурированный курс с объяснениями на русском языке, грамматическими таблицами и интерактивными упражнениями.
            Основан на методике популярных учебников: Menschen, Netzwerk, Schritte International.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{lessons.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">уроков</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{totalQuestions}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">упражнений</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{vocabulary.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">слов</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{grammarTopics.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">тем грамматики</p>
          </div>
        </div>

        <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Что входит в курс</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">📚 Уроки</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                20 уроков от алфавита до сложных грамматических конструкций. Каждый урок содержит описание тем и ссылки на упражнения.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">🧠 Грамматика</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Подробные таблицы падежей, артиклей, времён, порядка слов с примерами и объяснениями на русском.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">📖 Словарь</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Слова с артиклями (der/die/das), фонетической транскрипцией, примерами предложений и переводом.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">🎯 Упражнения</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Переводы, подбор артиклей, спряжение, падежи, порядок слов — с мгновенной проверкой ответов.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold mb-4">Уровни CEFR</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 mt-1">A1</span>
              <div>
                <p className="font-medium">Начальный уровень</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Понимаете и используете базовые фразы, представляете себя, описываете место обитания.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 mt-1">A2</span>
              <div>
                <p className="font-medium">Предсредний уровень</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Понимаете часто используемые выражения, общаетесь в типичных ситуациях.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 mt-1">B1</span>
              <div>
                <p className="font-medium">Средний уровень</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Понимаете основные идеи чётких сообщений, создаёте связные тексты на знакомые темы.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
