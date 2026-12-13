import { useEffect, useState, useCallback } from 'react'
import Layout from '@/components/layout'
import { vocabulary, categories } from '@/data/vocabulary'
import { Search, X, Volume2, ChevronLeft, ChevronRight, Layers, List, RotateCcw } from 'lucide-react'
import { speakGerman } from '@/lib/speech'

export default function VocabularyPage() {
  const [theme, setTheme] = useState('light')
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [viewMode, setViewMode] = useState('list') // 'list' or 'cards'
  const [cardIndex, setCardIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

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

  const filtered = vocabulary.filter(v => {
    const matchSearch = !search ||
      v.word.toLowerCase().includes(search.toLowerCase()) ||
      v.translation.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === 'all' || v.category === activeCategory
    return matchSearch && matchCategory
  })

  const currentCard = filtered[cardIndex]

  const nextCard = useCallback(() => {
    setIsFlipped(false)
    setCardIndex(i => (i + 1) % filtered.length)
  }, [filtered.length])

  const prevCard = useCallback(() => {
    setIsFlipped(false)
    setCardIndex(i => (i - 1 + filtered.length) % filtered.length)
  }, [filtered.length])

  const speakCard = () => {
    if (currentCard) speakGerman(currentCard.word, 0.8)
  }

  const articleColor = {
    der: 'text-blue-600 dark:text-blue-400',
    die: 'text-red-600 dark:text-red-400',
    das: 'text-green-600 dark:text-green-400',
    '': 'text-gray-500',
  }

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">Словарь</h1>
            <p className="text-gray-500 dark:text-gray-400">
              {vocabulary.length} слов с артиклями, транскрипцией и произношением
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { setViewMode('list'); setCardIndex(0); setIsFlipped(false) }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                viewMode === 'list' ? 'bg-german-red text-white' : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <List size={16} /> Список
            </button>
            <button
              onClick={() => { setViewMode('cards'); setCardIndex(0); setIsFlipped(false) }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                viewMode === 'cards' ? 'bg-german-red text-white' : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <Layers size={16} /> Карточки
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск по немецкому или русскому..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCardIndex(0); setIsFlipped(false) }}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-german-card focus:outline-none focus:border-german-red transition"
          />
          {search && (
            <button
              onClick={() => { setSearch(''); setCardIndex(0) }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => { setActiveCategory('all'); setCardIndex(0); setIsFlipped(false) }}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
              activeCategory === 'all'
                ? 'bg-german-red text-white'
                : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
            }`}
          >
            Все
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setCardIndex(0); setIsFlipped(false) }}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                activeCategory === cat.id
                  ? 'bg-german-red text-white'
                  : 'bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {viewMode === 'list' ? (
          /* List view */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(word => (
              <div key={word.id} className="card-hover bg-white dark:bg-german-card rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      {word.article && (
                        <span className={`font-semibold ${articleColor[word.article]}`}>{word.article}</span>
                      )}
                      <span className="font-bold text-lg">{word.word}</span>
                    </div>
                    <span className="text-xs text-gray-400">{word.pronunciation}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => speakGerman(word.word, 0.8)}
                      className="p-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/30 transition"
                      title="Послушать"
                    >
                      <Volume2 size={16} className="text-blue-500" />
                    </button>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      word.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : word.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    }`}>{word.level}</span>
                  </div>
                </div>

                <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">{word.translation}</p>

                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 italic">
                  {word.example}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">
                  {word.exampleTranslation}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400 capitalize">{word.category}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Flashcard view */
          filtered.length > 0 ? (
            <div className="max-w-lg mx-auto">
              {/* Card counter */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {cardIndex + 1} / {filtered.length}
                </span>
                <button
                  onClick={() => { setCardIndex(0); setIsFlipped(false) }}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-german-red transition"
                >
                  <RotateCcw size={14} /> Сбросить
                </button>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
                <div
                  className="bg-german-red h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((cardIndex + 1) / filtered.length) * 100}%` }}
                />
              </div>

              {/* Flashcard */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer min-h-[320px] relative mb-6"
                style={{ perspective: '1000px' }}
              >
                <div
                  className="w-full h-full transition-transform duration-500 relative"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 bg-white dark:bg-german-card rounded-2xl border-2 border-german-red p-8 flex flex-col items-center justify-center"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <span className="text-sm text-gray-400 mb-4">Нажмите, чтобы перевернуть</span>
                    <div className="flex items-baseline gap-2 mb-3">
                      {currentCard.article && (
                        <span className={`text-2xl font-bold ${articleColor[currentCard.article]}`}>
                          {currentCard.article}
                        </span>
                      )}
                      <span className="text-4xl font-bold">{currentCard.word}</span>
                    </div>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">{currentCard.pronunciation}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); speakGerman(currentCard.word, 0.8) }}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
                    >
                      <Volume2 size={18} /> Послушать
                    </button>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full mt-4 ${
                      currentCard.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : currentCard.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    }`}>
                      {currentCard.level}
                    </span>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 bg-german-red text-white rounded-2xl p-8 flex flex-col items-center justify-center"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <span className="text-sm text-white/60 mb-4">Перевод</span>
                    <span className="text-4xl font-bold text-center mb-6">{currentCard.translation}</span>
                    <div className="bg-white/10 rounded-xl p-4 w-full">
                      <p className="text-lg italic mb-1">{currentCard.example}</p>
                      <p className="text-sm text-white/70">{currentCard.exampleTranslation}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={prevCard}
                  className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-german-card border border-gray-200 dark:border-gray-700 rounded-xl font-medium hover:border-german-red transition"
                >
                  <ChevronLeft size={18} /> Назад
                </button>
                <button
                  onClick={() => { speakGerman(currentCard.word, 0.8); nextCard() }}
                  className="flex items-center gap-2 px-6 py-3 bg-german-red text-white rounded-xl font-semibold hover:bg-red-700 transition"
                >
                  Далее <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500 dark:text-gray-400">
              <p className="text-xl mb-2">Ничего не найдено</p>
              <p>Попробуйте изменить запрос</p>
            </div>
          )
        )}

        {viewMode === 'list' && filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <p className="text-xl mb-2">Ничего не найдено</p>
            <p>Попробуйте изменить запрос</p>
          </div>
        )}
      </div>
    </Layout>
  )
}
