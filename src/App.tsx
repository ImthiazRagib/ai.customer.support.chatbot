
import './App.css'
import { Link } from 'react-router'
import { AppRoutes } from './routes'
import { useTheme } from './context/ThemeContext'

function App() {
  const { colors, theme, toggleTheme } = useTheme()

  return (
    <div
      className={`min-h-screen transition-colors ${colors.background} ${colors.text}`}
    >
      <header className={`border-b backdrop-blur border-${colors.border}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-lg font-semibold tracking-tight">
            <span className={`text-${colors.primary}`}>AI</span> Support
          </div>

          <div className="flex items-center gap-4 text-sm font-medium">
            <Link
              to="/"
              className="rounded-full px-3 py-1 hover:bg-slate-200/80 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="rounded-full px-3 py-1 hover:bg-slate-200/80 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-200"
            >
              About us
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="ml-2 inline-flex items-center gap-1 rounded-full border border-slate-300/60 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm hover:border-indigo-400 hover:text-indigo-600 dark:border-white/15 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-200"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background:
                    theme === 'dark'
                      ? 'radial-gradient(circle at 30% 30%, #facc15, #eab308)'
                      : 'radial-gradient(circle at 30% 30%, #0f172a, #020617)',
                }}
              />
              <span>{theme === 'dark' ? 'Dark' : 'Light'} theme</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <AppRoutes />
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AI Customer Support Demo
      </footer>
    </div>
  )
}

export default App
