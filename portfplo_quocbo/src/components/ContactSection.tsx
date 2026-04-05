import { MailIcon, MapPinIcon } from './icons'

export function ContactSection() {
  return (
    <section id="contact" className="section-shell pt-8 pb-18 sm:pb-24">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-brand-200">Contact</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight font-semibold text-white sm:text-5xl">
              Let&apos;s build something exceptional.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-copy">
              Nếu bạn muốn một landing page giống style ảnh mẫu nhưng sạch hơn, tách component tốt
              hơn và sẵn sàng phát triển tiếp, tôi có thể triển khai từ concept đến code.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: MailIcon, label: 'Mail', value: 'hello@quocbo.dev' },
              { icon: MapPinIcon, label: 'Location', value: 'Ho Chi Minh City, Vietnam' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Icon className="size-5 text-brand-200" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-copy-soft">{label}</p>
                  <p className="mt-1 text-sm text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6 sm:p-8">
          <form className="grid gap-5">
            <label className="grid gap-2 text-sm text-copy">
              Full Name
              <input
                type="text"
                placeholder="John Doe"
                className="rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3 text-white outline-none transition placeholder:text-copy-soft focus:border-brand-300/40"
              />
            </label>

            <label className="grid gap-2 text-sm text-copy">
              Email
              <input
                type="email"
                placeholder="john@example.com"
                className="rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3 text-white outline-none transition placeholder:text-copy-soft focus:border-brand-300/40"
              />
            </label>

            <label className="grid gap-2 text-sm text-copy">
              Project Brief
              <textarea
                rows={6}
                placeholder="Tell me about your project..."
                className="rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3 text-white outline-none transition placeholder:text-copy-soft focus:border-brand-300/40"
              />
            </label>

            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
