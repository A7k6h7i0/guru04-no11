import { motion } from 'framer-motion'
import { images } from '../../data/images'
import { AnimatedSection } from '../ui/AnimatedSection'

export function CtaBanner() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <img
        src={images.home.cta}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-guru-navy/85" />
      <AnimatedSection className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center text-white">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
          The Best Courses like Elsewhere. Come get trained. Guaranteed Placements.
        </h2>
        <p className="mt-4 text-lg italic text-white/80">
          You&apos;ll get what you came for!
        </p>
        <motion.a
          href="/courses"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block mt-8 px-10 py-4 bg-guru-orange text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange-hover transition-colors shadow-lg shadow-guru-orange/30"
        >
          Browse Courses
        </motion.a>
      </AnimatedSection>
    </section>
  )
}
