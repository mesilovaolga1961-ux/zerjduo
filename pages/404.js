import Link from 'next/link'

export default function Error404() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-german-dark">
      <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center max-w-md w-full shadow-sm">
        <h1 className="text-6xl font-bold text-german-red mb-4">404</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Страница не найдена</p>
        <Link
          href="/"
          className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition inline-block"
        >
          Вернуться на главную
        </Link>
      </div>
    </div>
  )
}
