import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { events } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

export function Events() {
  return (
    <section id="gallery" className="py-16 lg:py-24 bg-guru-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-guru-navy uppercase tracking-wide">
            Upcoming Events
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-guru-orange" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <AnimatedSection key={event.title} delay={index * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                className="bg-white p-8 shadow-sm hover:shadow-lg transition-shadow duration-500 border-l-4 border-guru-orange h-full flex flex-col"
              >
                <div className="flex items-center gap-2 text-guru-orange mb-4">
                  <Calendar size={18} />
                  <time className="text-sm font-bold uppercase tracking-wide">
                    {event.date}
                  </time>
                </div>
                <h3 className="font-serif text-xl font-bold text-guru-navy">{event.title}</h3>
                <p className="mt-4 text-sm text-guru-muted leading-relaxed flex-1">
                  {event.excerpt}
                </p>
                <a
                  href="#"
                  className="mt-6 text-xs font-bold uppercase tracking-widest text-guru-navy hover:text-guru-orange transition-colors"
                >
                  Read More →
                </a>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
