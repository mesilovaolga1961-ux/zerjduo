import { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import AIChat from '@/components/ai-chat'
import { WritingChecker, SmartExercises, VocabQuiz } from '@/components/ai-tools'
import { Sparkles, MessageCircle, PenLine, Brain, BookOpen } from 'lucide-react'

export default function AIPage() {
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

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-german-red to-german-gold rounded-xl flex items-center justify-center">
            <Sparkles size={22} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold">ИИ-помощник</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Чат, проверка предложений, генерация упражнений и тесты по словарю
        </p>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* AI Chat */}
          <div className="lg:row-span-2">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle size={20} className="text-german-red" />
              <h2 className="font-bold text-lg">Чат с ИИ</h2>
            </div>
            <AIChat />
          </div>

          {/* Writing Checker */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <PenLine size={20} className="text-german-gold" />
              <h2 className="font-bold text-lg">Проверка предложений</h2>
            </div>
            <WritingChecker />
          </div>

          {/* Smart Exercises */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Brain size={20} className="text-purple-500" />
              <h2 className="font-bold text-lg">Умные упражнения</h2>
            </div>
            <SmartExercises />
          </div>

          {/* Vocabulary Quiz */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={20} className="text-blue-500" />
              <h2 className="font-bold text-lg">Тест по словарю</h2>
            </div>
            <VocabQuiz />
          </div>
        </div>
      </div>
    </Layout>
  )
}
