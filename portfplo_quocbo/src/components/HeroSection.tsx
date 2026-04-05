import heroImage from '../assets/hero.png'
import { ArrowUpRightIcon, LayersIcon, SparkIcon } from './icons'

export function HeroSection() {
  return (
    <section className="section-shell relative overflow-hidden pt-14 pb-18 sm:pt-20 sm:pb-24">
      <div className="mesh-glow absolute inset-0 -z-10 opacity-70" />

      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="space-y-5">
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-brand-200">
              Available for projects
            </span>
            <h1 className="text-balance font-display text-5xl leading-none font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Quoc Bo.
              <span className="title-gradient mt-2 block">Fullstack Developer.</span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-copy sm:text-lg">
              Tôi thiết kế và xây dựng landing page, dashboard và hệ thống nội bộ với ưu tiên
              tốc độ, tính rõ ràng và trải nghiệm thật sự có chiều sâu khi đưa lên production.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 transition hover:scale-[1.02]"
            >
              View Projects
              <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/4 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-300/40 hover:bg-white/8"
            >
              Contact Me
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: LayersIcon,
                label: 'Component-first',
                text: 'Tách section và data để dễ mở rộng.',
              },
              {
                icon: SparkIcon,
                label: 'Tailwind clean',
                text: 'Class rõ mục đích, không chồng chéo CSS cũ.',
              },
              {
                icon: ArrowUpRightIcon,
                label: 'Subtle 3D',
                text: 'Hero có chiều sâu bằng perspective an toàn.',
              },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="panel px-5 py-5">
                <Icon className="mb-4 size-5 text-brand-200" />
                <h3 className="mb-2 text-sm font-semibold text-white">{label}</h3>
                <p className="text-sm leading-6 text-copy-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="hero-orb absolute -top-10 -right-8 h-36 w-36 rounded-full bg-brand-400/25 blur-3xl" />
          <div className="hero-orb absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-cyan-400/18 blur-3xl" />

          <div className="hero-card panel relative overflow-hidden rounded-[34px] border-white/10 bg-linear-to-br from-white/8 to-white/[0.03] p-5 sm:p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),linear-gradient(145deg,rgba(124,108,255,0.14),transparent_45%)]" />
            <div className="hero-card-layer relative rounded-[26px] border border-white/10 bg-ink-900 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-copy-soft">Creative Dev</p>
                  <p className="mt-2 font-display text-xl font-semibold text-white">3D Motion Hero</p>
                </div>
                <div className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs text-brand-200">
                  Live
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_34%),linear-gradient(180deg,#11192f_0%,#090d1b_100%)] p-6">
                <div className="absolute inset-x-8 top-4 h-px bg-linear-to-r from-transparent via-white/35 to-transparent" />
                <div className="absolute -right-10 top-10 h-28 w-28 rounded-full bg-brand-400/20 blur-2xl" />

                <img
                  src={heroImage}
                  alt="Portrait showcase"
                  className="relative z-10 mx-auto aspect-[4/5] w-full max-w-[320px] rounded-[18px] object-cover grayscale"
                />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.26em] text-copy-soft">Focus</p>
                  <p className="mt-2 text-sm font-medium text-white">Premium landing pages</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.26em] text-copy-soft">Stack</p>
                  <p className="mt-2 text-sm font-medium text-white">React, Tailwind, Node.js</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
