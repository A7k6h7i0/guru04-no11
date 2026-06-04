import { motion, AnimatePresence } from 'framer-motion'
import { Palette, X, Check } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'

export function ColorSchemePanel() {
  const { skinId, setSkinId, skins } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05, x: -4 }}
        whileTap={{ scale: 0.95 }}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-[60] flex items-center gap-2 pl-4 pr-3 py-3 bg-guru-navy text-white shadow-xl rounded-l-lg border border-r-0 border-white/10"
        aria-label="Open color scheme picker"
      >
        <Palette size={20} className="text-guru-orange" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">
          Colors
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-guru-navy/40 z-[70] backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 bottom-0 z-[80] w-full max-w-sm bg-white shadow-2xl flex flex-col"
              role="dialog"
              aria-label="Color scheme selection"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-guru-border bg-guru-bg">
                <div>
                  <h2 className="font-serif text-xl font-bold text-guru-navy uppercase">
                    Color Scheme
                  </h2>
                  <p className="text-xs text-guru-muted mt-1">
                    15 predefined skins — like Guru theme BPanel
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-2 text-guru-navy hover:text-guru-orange transition-colors"
                  aria-label="Close"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 gap-3">
                  {skins.map((s, i) => {
                    const active = s.id === skinId
                    return (
                      <motion.button
                        key={s.id}
                        type="button"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => setSkinId(s.id)}
                        className={`flex items-center gap-4 p-3 rounded-lg border-2 text-left transition-all ${
                          active
                            ? 'border-guru-orange bg-guru-orange/5 shadow-md'
                            : 'border-guru-border hover:border-guru-navy/30 hover:bg-guru-bg'
                        }`}
                      >
                        <span className="flex shrink-0 overflow-hidden rounded-md shadow-sm h-10 w-16 border border-guru-border">
                          <span
                            className="w-1/2 h-full"
                            style={{ backgroundColor: s.primary }}
                          />
                          <span
                            className="w-1/2 h-full"
                            style={{ backgroundColor: s.accent }}
                          />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-guru-navy truncate">
                            {s.name}
                          </span>
                          <span className="block text-xs text-guru-muted font-mono mt-0.5">
                            {s.primary} · {s.accent}
                          </span>
                        </span>
                        {active && (
                          <span className="shrink-0 w-7 h-7 rounded-full bg-guru-orange flex items-center justify-center text-white">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div className="p-6 border-t border-guru-border bg-guru-bg">
                <p className="text-xs text-guru-muted text-center">
                  Selection is saved automatically and applied across all pages.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
