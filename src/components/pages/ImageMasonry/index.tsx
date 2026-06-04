import { motion } from 'framer-motion'
import { AnimatedSection } from '../../ui/AnimatedSection'

export type ImageMasonryProps = {
  images: readonly string[]
  columns?: 2 | 3 | 4
}

export function ImageMasonry({ images, columns = 3 }: ImageMasonryProps) {
  const colClass =
    columns === 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'sm:grid-cols-2'
        : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={`grid grid-cols-1 ${colClass} gap-4 lg:gap-6`}>
      {images.map((src, index) => (
        <AnimatedSection key={`${src}-${index}`} delay={(index % 6) * 0.08}>
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className={`overflow-hidden shadow-md hover:shadow-xl transition-shadow ${
              index % 5 === 0 ? 'sm:row-span-2' : ''
            }`}
          >
            <motion.img
              src={src}
              alt=""
              className={`w-full object-cover ${
                index % 5 === 0 ? 'h-[420px] sm:h-full min-h-[280px]' : 'h-56 sm:h-64'
              }`}
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        </AnimatedSection>
      ))}
    </div>
  )
}

export default ImageMasonry
