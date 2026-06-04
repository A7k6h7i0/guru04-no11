import { motion } from 'framer-motion'

export function TopBar() {
  return (
    <div className="bg-guru-navy text-white text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between py-2.5 gap-2">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center sm:text-left"
        >
          Create you own custom course.{' '}
          <a href="/courses" className="underline hover:text-guru-orange transition-colors">
            Learn How?
          </a>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="#login"
            className="hover:text-guru-orange transition-colors font-medium tracking-wide"
          >
            Login / Register Now
          </a>
        </motion.div>
      </div>
    </div>
  )
}
