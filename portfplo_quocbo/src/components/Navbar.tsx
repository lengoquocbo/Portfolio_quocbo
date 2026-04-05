import { navItems } from '../data/portfolioData'

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-ink-950/70 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-4 py-5">
        <a href="#" className="font-display text-sm font-semibold tracking-[0.24em] text-white uppercase">
          DevArchitect
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-copy transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-brand-300/40 bg-brand-400 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-300"
        >
          Contact
        </a>
      </div>
    </header>
  )
}
