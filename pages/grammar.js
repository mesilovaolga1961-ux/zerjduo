import { useEffect, useState } from 'react'
import Layout from '@/components/layout'
import { grammarTopics } from '@/data/grammar'
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react'

export default function GrammarPage() {
  const [theme, setTheme] = useState('light')
  const [expandedId, setExpandedId] = useState(null)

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

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Грамматика</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          {grammarTopics.length} тем с таблицами и объяснениями на русском языке
        </p>

        <div className="space-y-4">
          {grammarTopics.map(topic => {
            const isExpanded = expandedId === topic.id
            return (
              <div
                key={topic.id}
                className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => toggleExpand(topic.id)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen size={20} className="text-german-red flex-shrink-0" />
                    <div>
                      <h2 className="font-semibold">{topic.title}</h2>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        topic.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : topic.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      }`}>
                        {topic.level}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
                    <div
                      className="prose prose-sm dark:prose-invert max-w-none mt-4"
                      dangerouslySetInnerHTML={{ __html: topic.content }}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}
