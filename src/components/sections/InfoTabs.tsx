import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { tabs } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

export function InfoTabs() {
  const [active, setActive] = useState(tabs[0].id)
  const current = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <section className="py-16 lg:py-24 bg-guru-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-0 border-b border-guru-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`relative px-6 py-4 text-sm font-bold uppercase tracking-wide transition-colors ${
                  active === tab.id
                    ? 'text-guru-orange'
                    : 'text-guru-gray hover:text-guru-navy'
                }`}
              >
                {tab.label}
                {active === tab.id && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-guru-orange"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="mt-10 max-w-4xl mx-auto text-center min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="text-guru-muted leading-relaxed text-base sm:text-lg"
              >
                {current.content}
              </motion.p>
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
