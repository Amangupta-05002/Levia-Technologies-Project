import { useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Product Manager at TechCorp',
    quote: 'Tasflow cut our project planning time in half. The AI prioritization is a game-changer.',
    avatar: '👩‍💼',
  },
  {
    name: 'Marcus Johnson',
    role: 'Engineering Lead at StartupXYZ',
    quote: 'Our team velocity increased 40% after switching to Tasflow. Highly recommend it.',
    avatar: '👨‍💻',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Operations Director at GrowthCo',
    quote: 'The integration ecosystem is incredible. All our tools talk to each other now.',
    avatar: '👩‍🔬',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="space-y-10">
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-purple-300">Social proof</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Trusted by teams worldwide.</h2>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-soft sm:p-10">
        <div className="absolute left-6 top-6 text-4xl opacity-20">💬</div>

        <p className="text-lg leading-8 text-slate-100">{testimonials[current].quote}</p>

        <div className="mt-8 flex items-center justify-between">
          <div>
            <p className="text-base font-semibold text-white">{testimonials[current].name}</p>
            <p className="text-sm text-slate-400">{testimonials[current].role}</p>
          </div>
          <span className="text-4xl">{testimonials[current].avatar}</span>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={prev}
            className="rounded-full border border-slate-700 bg-slate-900/90 p-3 transition hover:bg-slate-800 active:scale-95"
          >
            ←
          </button>
          <button
            onClick={next}
            className="rounded-full border border-slate-700 bg-slate-900/90 p-3 transition hover:bg-slate-800 active:scale-95"
          >
            →
          </button>
        </div>

        <div className="mt-6 flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition ${index === current ? 'w-8 bg-purple-500' : 'w-2 bg-slate-600 hover:bg-slate-500'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
