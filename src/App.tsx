
import './App.css'
import { Link } from 'react-router'
import { AppRoutes } from './routes'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-lg font-semibold tracking-tight">
            <span className="text-indigo-400">AI</span> Support
          </div>

          <div className="flex items-center gap-4 text-sm font-medium text-slate-200">
            <Link
              to="/"
              className="rounded-full px-3 py-1 hover:bg-slate-800 hover:text-indigo-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="rounded-full px-3 py-1 hover:bg-slate-800 hover:text-indigo-200"
            >
              About us
            </Link>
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
