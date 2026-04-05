import { stackItems } from '../data/portfolioData'
import { CodeIcon, LayersIcon, ServerIcon, SparkIcon } from './icons'
import { SectionHeading } from './SectionHeading'

const icons = [CodeIcon, ServerIcon, LayersIcon, SparkIcon, CodeIcon]

export function StackSection() {
  return (
    <section id="stack" className="section-shell section-gap">
      <div className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Stack được nhóm theo đúng cách bạn sẽ mở rộng dự án thật."
          description="Thay vì chỉ liệt kê công nghệ, phần này chia theo năng lực triển khai để landing page vừa đẹp ở bề mặt vừa có nền tảng tốt khi phát triển tiếp."
          align="center"
        />

        <div className="grid gap-5 lg:grid-cols-6">
          {stackItems.map((item, index) => {
            const Icon = icons[index]
            const wide = index === 0 || index === 4

            return (
              <article
                key={item.title}
                className={`panel relative overflow-hidden p-6 ${wide ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              >
                <div className={`absolute inset-0 bg-linear-to-br ${item.accent}`} />
                <div className="relative">
                  <div className="mb-10 inline-flex rounded-2xl border border-white/10 bg-white/6 p-3">
                    <Icon className="size-5 text-brand-200" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-copy-soft">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-ink-950/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-copy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
