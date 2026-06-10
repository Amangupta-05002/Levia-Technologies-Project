import EmailForm from './EmailForm';

export default function CTA() {
  return (
    <section id="cta" className="rounded-[2rem] border border-purple-500/20 bg-purple-500/5 p-8 sm:p-10 lg:p-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.32em] text-purple-300">Get started today</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Stop drowning in tasks. Start shipping faster.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">Join thousands of teams already using Tasflow to streamline their workflows, reduce bottlenecks, and deliver projects on time with unprecedented clarity.</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <EmailForm />
          <a href="#features" className="inline-flex min-w-[170px] items-center justify-center rounded-full border border-white/15 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
            Schedule a demo
          </a>
        </div>
      </div>
    </section>
  );
}
