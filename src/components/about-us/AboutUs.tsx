export function AboutUs() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/80">
          About this project
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Built for fast, friendly support.
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          This is a simple demo UI for an AI‑powered customer support chatbot. It uses React,
          Vite, Tailwind CSS, and React Router to give you a clean starting point for your own
          product landing page.
        </p>
      </header>

      <div className="grid gap-6 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:grid-cols-3">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-100">Tech stack</h2>
          <p className="text-xs text-slate-300">
            React 19, Vite, Tailwind CSS 4, and the latest React Router give you a modern,
            fast‑refresh development experience.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-100">Use cases</h2>
          <p className="text-xs text-slate-300">
            Ideal for prototyping a help center, in‑app assistant, or marketing site for an AI
            customer support product.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-100">Next steps</h2>
          <p className="text-xs text-slate-300">
            Connect this UI to your backend or an AI provider, customise the copy, and plug it
            into your preferred chat widget.
          </p>
        </div>
      </div>

      <section className="space-y-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-4 text-xs text-slate-300">
        <h2 className="text-sm font-semibold text-slate-100">Make it your own</h2>
        <p>
          You can freely change the layout, colours, and components to match your brand. This
          page is intentionally minimal so it&apos;s easy to extend.
        </p>
      </section>
    </section>
  )
}

export default AboutUs

