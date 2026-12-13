import Navbar from './navbar'
import Footer from './footer'

export default function Layout({ children, theme, toggleTheme }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-german-dark text-gray-900 dark:text-white">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
