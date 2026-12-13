import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '@/components/layout'
import { lessons } from '@/data/lessons'
import { practicalLessons } from '@/data/practicalLessons'
import { exercises } from '@/data/exercises'
import { practicalExercises } from '@/data/practicalExercises'
import { vocabulary } from '@/data/vocabulary'
import { allPracticalVocabulary } from '@/data/practicalVocabulary'
import { grammarTopics } from '@/data/grammar'
import { speechExercises } from '@/data/speechExercises'
import { practicalSpeechExercises } from '@/data/practicalSpeech'
import { BookOpen, Brain, Library, GraduationCap, ArrowRight, Mic, Home as HomeIcon, Briefcase, Plane, Sparkles } from 'lucide-react'

export default function Home() {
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

  const totalQuestions = exercises.reduce((sum, ex) => sum + ex.questions.length, 0) +
    practicalExercises.reduce((sum, ex) => sum + ex.questions.length, 0)
  const totalSpeech = speechExercises.reduce((sum, ex) => sum + ex.questions.length, 0) +
    practicalSpeechExercises.reduce((sum, ex) => sum + ex.questions.length, 0)
  const totalWords = vocabulary.length + allPracticalVocabulary.length

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-german-red via-red-600 to-red-800 text-white relative overflow-hidden">
        <div className="absolute top-10 right-10 text-8xl opacity-10 hidden md:block">🇩🇪</div>
        <div className="absolute bottom-10 left-10 text-6xl opacity-10 hidden md:block">📖</div>

        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🇩🇪</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">Курс немецкого для переезда</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Немецкий <br />
              <span className="text-german-gold">для жизни в Германии</span>
            </h1>
            <p className="text-lg text-white/80 mb-8">
              От базовых фраз до поиска жилья, работы и общения с врачом. Полный курс с распознаванием речи для переезда в Германию.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/lessons"
                className="bg-german-gold text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition flex items-center gap-2"
              >
                <BookOpen size={18} />
                Начать курс
              </Link>
              <Link
                href="/practical"
                className="bg-white/20 backdrop-blur border border-white/30 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition flex items-center gap-2"
              >
                <Plane size={18} />
                Для переезда
              </Link>
              <Link
                href="/speaking"
                className="bg-white/10 backdrop-blur border border-white/30 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition flex items-center gap-2"
              >
                <Mic size={18} />
                Говорить
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{lessons.length + practicalLessons.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">уроков</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{totalQuestions}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">упражнений</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{totalSpeech}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">фраз на говорение</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{totalWords}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">слов</p>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-5 text-center">
            <p className="text-3xl font-bold text-german-red">{grammarTopics.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">тем грамматики</p>
          </div>
        </div>
      </div>

      {/* Main sections */}
      <div className="max-w-6xl mx-auto px-4 mt-12">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Regular lessons */}
          <Link href="/lessons" className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 card-hover block group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-german-red/10 dark:bg-german-red/20 rounded-2xl flex items-center justify-center">
                <BookOpen size={28} className="text-german-red" />
              </div>
              <div>
                <h2 className="text-xl font-bold group-hover:text-german-red transition">Базовый курс</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{lessons.length} уроков от A1 до B1</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Алфавит, глаголы, падежи, времена — с подробными таблицами и объяснениями.
            </p>
            <span className="text-german-red font-medium flex items-center gap-1 text-sm">
              Перейти <ArrowRight size={16} />
            </span>
          </Link>

          {/* Practical lessons */}
          <Link href="/practical" className="bg-gradient-to-br from-german-gold to-yellow-500 text-black rounded-2xl p-8 card-hover block group relative overflow-hidden">
            <div className="absolute top-4 right-4 text-6xl opacity-20">🏠</div>
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="w-14 h-14 bg-black/10 rounded-2xl flex items-center justify-center">
                <HomeIcon size={28} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Для переезда</h2>
                <p className="text-sm text-black/60">{practicalLessons.length} практических уроков</p>
              </div>
            </div>
            <p className="text-black/70 mb-4 relative z-10">
              Жильё, прописка, работа, врач, магазин — всё для жизни в Германии.
            </p>
            <span className="font-medium flex items-center gap-1 text-sm relative z-10">
              Начать <ArrowRight size={16} />
            </span>
          </Link>

          {/* Speaking */}
          <Link href="/speaking" className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-8 card-hover block group relative overflow-hidden">
            <div className="absolute top-4 right-4 text-6xl opacity-20">🎤</div>
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Mic size={28} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Говорение</h2>
                <p className="text-sm text-blue-100">{totalSpeech} фраз с проверкой речи</p>
              </div>
            </div>
            <p className="text-blue-100 mb-4 relative z-10">
              Произносите фразы вслух — сайт распознаёт вашу речь и покажет точность.
            </p>
            <span className="font-medium flex items-center gap-1 text-sm relative z-10">
              Начать говорить <ArrowRight size={16} />
            </span>
          </Link>

          {/* Exercises */}
          <Link href="/exercises" className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 card-hover block group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-german-gold/10 dark:bg-german-gold/20 rounded-2xl flex items-center justify-center">
                <Brain size={28} className="text-german-gold" />
              </div>
              <div>
                <h2 className="text-xl font-bold group-hover:text-german-gold transition">Упражнения</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{totalQuestions} заданий</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Переводы, артикли, спряжение, падежи — мгновенная проверка ответов.
            </p>
            <span className="text-german-gold font-medium flex items-center gap-1 text-sm">
              Перейти <ArrowRight size={16} />
            </span>
          </Link>

          {/* Vocabulary */}
          <Link href="/vocabulary" className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 card-hover block group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-blue-500/10 dark:bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Library size={28} className="text-blue-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold group-hover:text-blue-500 transition">Словарь</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{totalWords} слов</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Слова с артиклями, произношением, флеш-карточками и примерами.
            </p>
            <span className="text-blue-500 font-medium flex items-center gap-1 text-sm">
              Перейти <ArrowRight size={16} />
            </span>
          </Link>

          {/* Grammar */}
          <Link href="/grammar" className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-8 card-hover block group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-purple-500/10 dark:bg-purple-500/20 rounded-2xl flex items-center justify-center">
                <GraduationCap size={28} className="text-purple-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold group-hover:text-purple-500 transition">Грамматика</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{grammarTopics.length} тем с таблицами</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Падежи, артикли, времена, порядок слов — подробные таблицы.
            </p>
            <span className="text-purple-500 font-medium flex items-center gap-1 text-sm">
              Перейти <ArrowRight size={16} />
            </span>
          </Link>

          {/* AI Assistant */}
          <Link href="/ai" className="bg-gradient-to-br from-purple-500 to-indigo-700 text-white rounded-2xl p-8 card-hover block group relative overflow-hidden">
            <div className="absolute top-4 right-4 text-6xl opacity-20">🤖</div>
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Sparkles size={28} />
              </div>
              <div>
                <h2 className="text-xl font-bold">ИИ-помощник</h2>
                <p className="text-sm text-purple-100">Чат, проверка, тесты</p>
              </div>
            </div>
            <p className="text-purple-100 mb-4 relative z-10">
              Общайся с ИИ по-немецки, проверяй предложения, решай сгенерированные упражнения.
            </p>
            <span className="font-medium flex items-center gap-1 text-sm relative z-10">
              Открыть <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </div>

      {/* Levels */}
      <div className="max-w-6xl mx-auto px-4 mt-12">
        <h2 className="text-2xl font-bold mb-6">Уровни курса</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">A1</span>
            <h3 className="font-bold mt-3 mb-2">Начальный</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Алфавит, базовая лексика, простые предложения.</p>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Приветствия и числа</li>
              <li>• Семья и еда</li>
              <li>• Настоящее время</li>
              <li>• Покупки и транспорт</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">A2</span>
            <h3 className="font-bold mt-3 mb-2">Предсредний</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Падежи, времена, модальные глаголы, бытовые темы.</p>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Nominativ / Akkusativ / Dativ</li>
              <li>• Perfekt и Präteritum</li>
              <li>• Поиск жилья и прописка</li>
              <li>• Врач и телефонные разговоры</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300">B1</span>
            <h3 className="font-bold mt-3 mb-2">Средний</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Сложные конструкции, работа, госучреждения.</p>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Konjunktiv II</li>
              <li>• Относительные предложения</li>
              <li>• Работа и собеседование</li>
              <li>• Государственные учреждения</li>
            </ul>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-6xl mx-auto px-4 mt-12 mb-8">
        <div className="bg-gradient-to-r from-german-dark to-german-card rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">Как учить немецкий с DeutschPro</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-bold mb-2">1. Читай урок</h3>
              <p className="text-sm text-gray-300">Подробные объяснения с таблицами</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🧠</div>
              <h3 className="font-bold mb-2">2. Решай упражнения</h3>
              <p className="text-sm text-gray-300">Мгновенная проверка ответов</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎤</div>
              <h3 className="font-bold mb-2">3. Говори</h3>
              <p className="text-sm text-gray-300">Проверка произношения через микрофон</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔄</div>
              <h3 className="font-bold mb-2">4. Повторяй</h3>
              <p className="text-sm text-gray-300">Флеш-карточки для запоминания слов</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
