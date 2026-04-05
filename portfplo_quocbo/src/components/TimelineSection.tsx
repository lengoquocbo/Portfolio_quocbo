import { timeline } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function TimelineSection() {
  return (
    <section id="journey" className="section-shell section-gap">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="Career Journey"
          title="Timeline đơn giản, dễ đọc, vẫn giữ đúng tinh thần engineering portfolio."
          description="Trục giữa giúp section này có cảm giác như bản blueprint, phù hợp tổng thể dark futuristic của trang."
          align="center"
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((item) => (
              <article
                key={`${item.period}-${item.title}`}
                className={`relative md:grid md:grid-cols-2 ${item.align === 'right' ? 'md:[&>*:first-child]:col-start-2' : ''}`}
              >
                <div className="relative pl-12 md:pl-0">
                  <div className="absolute left-[9px] top-8 size-3 rounded-full border border-brand-200 bg-brand-400 md:left-1/2 md:-translate-x-1/2" />

                  <div
                    className={`panel p-6 sm:p-8 ${item.align === 'left' ? 'md:mr-10' : 'md:ml-10'}`}
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-copy-soft">{item.period}</p>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm font-medium text-brand-200">{item.company}</p>
                    <p className="mt-4 text-sm leading-7 text-copy">{item.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
