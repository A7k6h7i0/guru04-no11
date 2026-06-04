import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'

type Props = {
  title: string
  subtitle: string
  image: string
  buttonLabel: string
  buttonHref?: string
}

export function ParallaxCta({
  title,
  subtitle,
  image,
  buttonLabel,
  buttonHref = '#',
}: Props) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-guru-navy/88" />
      <AnimatedSection className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center text-white">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
          {title}
        </h2>
        <p className="mt-4 text-lg italic text-white/80">{subtitle}</p>
        <motion.a
          href={buttonHref}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block mt-8 px-10 py-4 bg-guru-orange text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange-hover transition-colors shadow-lg"
        >
          {buttonLabel}
        </motion.a>
      </AnimatedSection>
    </section>
  )
}
