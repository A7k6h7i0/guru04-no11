import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type LogoProps = { light?: boolean }

export function Logo({ light = false }: LogoProps) {
  const diamond = light ? 'bg-white group-hover:bg-guru-orange' : 'bg-guru-navy group-hover:bg-guru-orange'
  const text = light ? 'text-white' : 'text-guru-navy'

  return (
    <Link to="/" className="flex items-center gap-3 group">
      <motion.div
        whileHover={{ rotate: 5, scale: 1.05 }}
        className="grid grid-cols-2 gap-0.5 w-10 h-10"
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`${diamond} transition-colors duration-300`}
            style={{
              clipPath:
                i % 2 === 0
                  ? 'polygon(0 0, 100% 0, 50% 100%)'
                  : 'polygon(50% 0, 100% 100%, 0 100%)',
            }}
          />
        ))}
      </motion.div>
      <span className={`font-serif text-2xl font-black tracking-wider uppercase ${text}`}>
        Guru
      </span>
    </Link>
  )
}
