import { stats } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'
import { useInView } from '../../hooks/useInView'
import { useCountUp } from '../../hooks/useCountUp'

function StatItem({ value, label }: { value: number; label: string }) {
  const { ref, inView } = useInView(0.3)
  const count = useCountUp(value, inView)

  return (
    <div ref={ref} className="text-center px-4">
      <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-guru-orange">
        {count.toLocaleString()}
      </p>
      <h3 className="mt-3 text-sm sm:text-base font-bold uppercase tracking-widest text-white/90">
        {label}
      </h3>
    </div>
  )
}

export function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-guru-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <AnimatedSection className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {stats.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </AnimatedSection>
    </section>
  )
}
