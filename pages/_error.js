export default function ErrorPage({ statusCode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-german-dark">
      <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center max-w-md w-full shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Ошибка {statusCode || 500}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Что-то пошло не так. Обновите страницу.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-german-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition w-full"
        >
          Обновить страницу
        </button>
      </div>
    </div>
  )
}
