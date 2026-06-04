import { Network, Wand2, Lightbulb, UserRound } from 'lucide-react'
import { motion } from 'framer-motion'
import { features } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

const icons = {
  network: Network,
  wand: Wand2,
  lightbulb: Lightbulb,
  user: UserRound,
}

export function Features() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon]
            return (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 mb-6 text-guru-navy group-hover:text-guru-orange transition-colors duration-300">
                    <Icon strokeWidth={1.2} size={56} />
                  </div>
                  <h3 className="font-serif text-lg font-black uppercase text-guru-navy tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm italic text-guru-navy/80">{feature.subtitle}</p>
                  <p className="mt-4 text-sm text-guru-muted leading-relaxed px-2">
                    {feature.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
