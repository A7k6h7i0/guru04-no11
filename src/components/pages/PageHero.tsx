import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

type Props = {
  title: string
  subtitle: string
  image: string
  breadcrumb?: string
}

export function PageHero({ title, subtitle, image, breadcrumb }: Props) {
  return (
    <section className="relative h-[380px] sm:h-[440px] lg:h-[500px] overflow-hidden">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-guru-navy/90 via-guru-navy/70 to-guru-navy/40" />

      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-white/70 text-sm mb-6"
        >
          <Link to="/" className="hover:text-guru-orange transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <span className="text-guru-orange">{breadcrumb ?? title}</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight max-w-3xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-4 text-lg text-white/85 max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  )
}
