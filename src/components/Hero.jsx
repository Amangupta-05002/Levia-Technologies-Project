import AnimatedCounter from './AnimatedCounter';

export default function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-purple-300">Boost productivity</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Work smarter with AI-powered task management.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Tasflow intelligently organizes your work, prioritizes what matters most, and automates routine tasks so your team can focus on high-impact work.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#cta" className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-purple-600">
              Start 14-day free trial
            </a>
            <a href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-slate-600">
              View all features
            </a>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900/80 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Smart prioritization</p>
            <p className="mt-4 text-base leading-7 text-slate-200">AI automatically prioritizes tasks based on deadlines, dependencies, and team velocity so nothing slips through the cracks.</p>
          </div>
          <div className="rounded-3xl bg-purple-600/10 p-6 text-slate-100 shadow-soft">
            <p className="text-sm uppercase tracking-[0.25em] text-purple-300">Real-time sync</p>
            <p className="mt-4 text-base leading-7 text-slate-200">Changes instantly sync across all devices and integrations, keeping your entire team on the same page without manual updates.</p>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-900/80 p-6 shadow-soft">
        <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-purple-500/15 blur-3xl" />
        <div className="relative rounded-[1.75rem] border border-slate-800 bg-slate-950 p-8 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Team productivity</p>
              <p className="mt-3 text-4xl font-semibold text-white">45%</p>
            </div>
            <span className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">Increased</span>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-5 py-4">
              <p className="text-sm text-slate-300">Tasks completed</p>
              <p className="text-sm font-semibold text-white"><AnimatedCounter end={342} /></p>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-5 py-4">
              <p className="text-sm text-slate-300">Avg resolution</p>
              <p className="text-sm font-semibold text-white">2.1d</p>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-slate-900/90 px-5 py-4">
              <p className="text-sm text-slate-300">Collaboration score</p>
              <p className="text-sm font-semibold text-white"><AnimatedCounter end={94} />%</p>
            </div>
          </div>
          <div className="mt-8 rounded-3xl bg-slate-800/80 p-5 text-slate-300">
            <p className="text-sm font-medium text-white">Latest milestone</p>
            <p className="mt-2 text-sm leading-6">Automated workflow rules enabled, team capacity forecasting active, and cross-project dependencies now visible.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
