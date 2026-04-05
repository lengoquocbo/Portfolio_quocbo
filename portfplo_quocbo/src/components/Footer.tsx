export function Footer() {
  return (
    <footer className="section-shell border-t border-white/6 py-8">
      <div className="flex flex-col gap-4 text-sm text-copy-soft sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display font-semibold text-white">DevArchitect</p>
        <div className="flex flex-wrap gap-5">
          <a href="#projects" className="transition hover:text-white">
            GitHub
          </a>
          <a href="#journey" className="transition hover:text-white">
            LinkedIn
          </a>
          <a href="#contact" className="transition hover:text-white">
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
