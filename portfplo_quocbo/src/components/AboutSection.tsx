import { stats } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-gap">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-8 sm:p-10">
          <SectionHeading
            eyebrow="The Architect's DNA"
            title="Xây landing page không chỉ đẹp, mà còn có cấu trúc đủ khỏe để scale."
            description="Tôi tập trung vào bố cục rõ ràng, component tái sử dụng được, và chuyển đổi từ design sang code một cách gọn gàng. Mục tiêu là giao diện nhìn premium nhưng phần code vẫn dễ maintain."
          />
          <p className="mt-8 max-w-2xl text-sm leading-7 text-copy-soft sm:text-base">
            Với dự án này, tôi giữ layout gần tinh thần ảnh mẫu nhưng nâng cấp thêm chiều sâu
            thị giác bằng lớp nền phát sáng, card 3D nhẹ và các panel có phân cấp rõ ràng.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="panel px-6 py-8">
              <p className="font-display text-4xl font-semibold text-brand-300">{stat.value}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.28em] text-copy-soft">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
