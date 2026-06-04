import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AnimatedSection } from '../ui/AnimatedSection'

type Props = {
  title: string
  paragraphs: string[]
  image: string
  imageRight?: boolean
  cta?: { label: string; href: string }
  bg?: 'white' | 'gray' | 'navy'
}

export function SplitSection({
  title,
  paragraphs,
  image,
  imageRight = false,
  cta,
  bg = 'white',
}: Props) {
  const bgClass =
    bg === 'navy'
      ? 'bg-guru-navy text-white'
      : bg === 'gray'
        ? 'bg-guru-bg'
        : 'bg-white'

  return (
    <section className={`py-16 lg:py-24 ${bgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            imageRight ? '' : ''
          }`}
        >
          <AnimatedSection
            className={imageRight ? 'lg:order-2' : ''}
            delay={0.1}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden shadow-xl"
            >
              <img src={image} alt="" className="w-full aspect-4/3 object-cover" />
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-guru-orange"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className={imageRight ? 'lg:order-1' : ''}>
            <h2
              className={`font-serif text-3xl sm:text-4xl font-black uppercase leading-tight ${
                bg === 'navy' ? 'text-white' : 'text-guru-navy'
              }`}
            >
              {title}
            </h2>
            <div className="mt-4 w-16 h-1 bg-guru-orange" />
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`mt-4 text-sm sm:text-base leading-relaxed ${
                  bg === 'navy' ? 'text-white/80' : 'text-guru-muted'
                }`}
              >
                {p}
              </motion.p>
            ))}
            {cta &&
              (cta.href.startsWith('/') ? (
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block mt-8">
                  <Link
                    to={cta.href}
                    className="inline-block px-8 py-4 bg-guru-orange text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange-hover transition-colors"
                  >
                    {cta.label}
                  </Link>
                </motion.div>
              ) : (
                <motion.a
                  href={cta.href}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block mt-8 px-8 py-4 bg-guru-orange text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-orange-hover transition-colors"
                >
                  {cta.label}
                </motion.a>
              ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
