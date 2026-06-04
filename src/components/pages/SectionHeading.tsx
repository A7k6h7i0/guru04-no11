import { AnimatedSection } from '../ui/AnimatedSection'

type Props = {
  title: string
  subtitle?: string
  light?: boolean
  center?: boolean
}

export function SectionHeading({
  title,
  subtitle,
  light = false,
  center = true,
}: Props) {
  return (
    <AnimatedSection className={center ? 'text-center mb-12 lg:mb-14' : 'mb-12 lg:mb-14'}>
      <h2
        className={`font-serif text-3xl sm:text-4xl font-black uppercase tracking-wide ${
          light ? 'text-white' : 'text-guru-navy'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-16 bg-guru-orange ${center ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base max-w-2xl leading-relaxed ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-white/80' : 'text-guru-muted'}`}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  )
}
