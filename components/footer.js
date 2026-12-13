export default function Footer() {
  return (
    <footer className="bg-white dark:bg-german-dark border-t border-gray-200 dark:border-gray-700 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="text-german-red">Deutsch</span>
            <span className="text-german-gold">Pro</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            Изучай немецкий язык от A1 до B1 🇩🇪
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>Сделано с ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
