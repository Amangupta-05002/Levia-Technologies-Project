import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-6 border-b border-slate-700 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-600/10 px-4 py-2 text-sm font-semibold text-purple-300">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
              Task Management Platform
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Tasflow transforms how teams organize, prioritize, and execute work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Streamline task management with intelligent automation, real-time collaboration, and seamless integrations that keep your team focused and productive.
            </p>
          </div>
          <div className="space-y-3 text-right md:text-left">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Used by 10,000+ teams</p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300 sm:gap-5">
              <span className="rounded-full bg-slate-900/80 px-4 py-2">Slack</span>
              <span className="rounded-full bg-slate-900/80 px-4 py-2">Notion</span>
              <span className="rounded-full bg-slate-900/80 px-4 py-2">Teams</span>
            </div>
          </div>
        </header>
        <main className="space-y-20 py-12">
          <Hero />
          <Features />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
