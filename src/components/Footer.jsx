export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 pt-8 text-sm text-slate-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Tasflow. Built for teams that build fast.</p>
        <div className="flex flex-wrap gap-4 text-slate-400">
          <a href="#features" className="hover:text-slate-200">Features</a>
          <a href="#cta" className="hover:text-slate-200">Get Started</a>
          <a href="#" className="hover:text-slate-200">Contact</a>
        </div>
      </div>
    </footer>
  );
}
