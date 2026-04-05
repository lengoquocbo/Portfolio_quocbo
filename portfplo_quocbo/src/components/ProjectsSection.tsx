import { projects } from '../data/portfolioData'
import { ArrowUpRightIcon } from './icons'
import { SectionHeading } from './SectionHeading'

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell section-gap">
      <div className="space-y-12">
        <SectionHeading
          eyebrow="Featured Work"
          title="Một vài case study đại diện cho hướng làm việc hiện tại."
          description="Các card dùng gradient khác nhau để tránh cảm giác template, nhưng vẫn giữ khung chung để toàn bộ landing page liền mạch."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="panel overflow-hidden">
              <div className={`relative h-60 overflow-hidden bg-linear-to-br ${project.gradient}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_24%),linear-gradient(180deg,rgba(4,10,27,0.2),rgba(4,10,27,0.88))]" />
                <div className="absolute inset-6 rounded-[24px] border border-white/8 bg-white/[0.03]" />
                <div className="absolute inset-x-12 top-12 h-14 rounded-full bg-white/8 blur-2xl" />
                <div className="absolute bottom-8 left-8 right-8 h-24 rounded-[22px] border border-white/10 bg-ink-950/75 backdrop-blur-sm" />
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-copy">{project.summary}</p>
                </div>

                <p className="text-sm font-medium text-brand-200">{project.metrics}</p>

                <div className="flex flex-wrap gap-5 text-sm text-copy-soft">
                  {project.links.map((link) => (
                    <a
                      key={link}
                      href="#contact"
                      className="inline-flex items-center gap-2 transition hover:text-white"
                    >
                      {link}
                      <ArrowUpRightIcon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
