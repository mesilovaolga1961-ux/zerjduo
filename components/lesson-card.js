import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function LessonCard({ lesson }) {
  return (
    <Link href={`/lesson/${lesson.id}`}>
      <div className="card-hover bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 cursor-pointer transition hover:border-german-red dark:hover:border-german-red">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{lesson.icon}</span>
          <ChevronRight size={20} className="text-gray-400" />
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
            lesson.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
            : lesson.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
            : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
          }`}>
            {lesson.level}
          </span>
        </div>

        <h3 className="font-semibold text-lg mb-1">{lesson.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{lesson.titleDe}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{lesson.description}</p>

        <div className="mt-4 flex flex-wrap gap-1">
          {lesson.topics.slice(0, 3).map((topic, i) => (
            <span key={i} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-400">
              {topic}
            </span>
          ))}
          {lesson.topics.length > 3 && (
            <span className="text-xs text-gray-400 px-1">+{lesson.topics.length - 3}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
