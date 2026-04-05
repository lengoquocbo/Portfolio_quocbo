type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      <span className="inline-flex rounded-full border border-brand-300/20 bg-brand-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-brand-200">
        {eyebrow}
      </span>
      <div className="space-y-3">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="text-sm leading-7 text-copy sm:text-base">{description}</p>
      </div>
    </div>
  )
}
