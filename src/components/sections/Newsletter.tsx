import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'

export function Newsletter() {
  return (
    <section className="bg-guru-bg border-y border-guru-border/60">
      <AnimatedSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
          <h2 className="font-serif text-xl sm:text-2xl text-guru-navy font-semibold lg:flex-1 leading-snug">
            Be the first to know about new Course and Discounts:{' '}
            <span className="italic">Subscribe to Newsletter</span>
          </h2>
          <form
            className="flex flex-col sm:flex-row gap-3 lg:flex-[1.2]"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Your Name"
              className="flex-1 px-4 py-3 border border-guru-border bg-white text-guru-muted text-sm focus:outline-none focus:border-guru-navy transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 px-4 py-3 border border-guru-border bg-white text-guru-muted text-sm focus:outline-none focus:border-guru-navy transition-colors"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-guru-navy text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange transition-colors whitespace-nowrap"
            >
              Subscribe
            </motion.button>
          </form>
        </div>
      </AnimatedSection>
    </section>
  )
}
