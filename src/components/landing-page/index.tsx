export function LandingPage() {
  return (
    <section className="space-y-12">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
            Smart AI customer support
          </span>

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Turn every customer chat into a great experience.
            </h1>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              This demo landing page showcases an AI-powered support assistant that instantly
              answers questions, reduces wait times, and keeps your customers delighted 24/7.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60">
              Start free demo
            </button>
            <button className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-indigo-400/70 hover:text-indigo-200">
              Watch how it works
            </button>
          </div>

          <ul className="mt-4 grid gap-2 text-xs text-slate-300 sm:text-sm">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              24/7 automated support that feels human.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Plug-and-play with your existing tools.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Analytics to understand what customers really ask.
            </li>
          </ul>
        </div>

        <div className="flex-1">
          <div className="relative mx-auto max-w-md rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl shadow-indigo-500/20">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span>Live chat preview</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                Online
              </span>
            </div>

            <div className="flex flex-col gap-3 text-xs">
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl bg-slate-800 px-3 py-2 text-slate-100">
                  Hi there! I&apos;m your AI assistant. How can I help you today?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl bg-indigo-500 px-3 py-2 text-white">
                  Can you help me onboard new team members faster?
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl bg-slate-800 px-3 py-2 text-slate-100">
                  Absolutely. I can answer HR questions, share internal docs, and give
                  step‑by‑step checklists for new hires.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="grid gap-6 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:grid-cols-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Faster replies</h2>
          <p className="mt-2 text-xs text-slate-300">
            Respond to common questions in milliseconds so your team can focus on the tricky
            conversations that need a human touch.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Consistent answers</h2>
          <p className="mt-2 text-xs text-slate-300">
            Keep every reply on‑brand and accurate by grounding the AI in your existing FAQs,
            help center, and internal knowledge.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Easy to customise</h2>
          <p className="mt-2 text-xs text-slate-300">
            Tweak tone of voice, escalation rules, and supported channels without changing your
            backend systems.
          </p>
        </div>
      </section>
    </section>
  )
}

export default LandingPage
