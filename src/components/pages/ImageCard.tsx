import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'

type Props = {
  image: string
  title: string
  description?: string
  badge?: string
  delay?: number
  aspect?: string
}

export function ImageCard({
  image,
  title,
  description,
  badge,
  delay = 0,
  aspect = 'aspect-4/3',
}: Props) {
  return (
    <AnimatedSection delay={delay}>
      <motion.article
        whileHover={{ y: -10 }}
        transition={{ type: 'spring', stiffness: 280 }}
        className="group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 h-full"
      >
        <div className={`relative overflow-hidden ${aspect}`}>
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-guru-navy/0 group-hover:bg-guru-navy/30 transition-colors duration-500" />
          {badge && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-guru-orange text-white text-xs font-bold uppercase">
              {badge}
            </span>
          )}
        </div>
        <div className="p-5 border-t-4 border-guru-orange">
          <h3 className="font-serif text-lg font-bold text-guru-navy group-hover:text-guru-orange transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm text-guru-muted leading-relaxed line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </motion.article>
    </AnimatedSection>
  )
}
