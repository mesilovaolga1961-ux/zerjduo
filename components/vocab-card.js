export default function VocabCard({ word }) {
  const articleColor = {
    der: 'text-blue-600 dark:text-blue-400',
    die: 'text-red-600 dark:text-red-400',
    das: 'text-green-600 dark:text-green-400',
    '': 'text-gray-500',
  }

  return (
    <div className="card-hover bg-white dark:bg-german-card rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition">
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
        <span className={`text-xs px-1.5 py-0.5 rounded ${
          word.level === 'A1' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
          : word.level === 'A2' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
          : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
        }`}>{word.level}</span>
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
  )
}
