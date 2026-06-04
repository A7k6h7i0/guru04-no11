import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { ImageMasonry } from '../components/pages/ImageMasonry'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { images } from '../data/images'

const filters = ['All', 'Campus', 'Events', 'Students', 'Graduation']

export function GalleryPage() {
  const [active, setActive] = useState('All')

  return (
    <>
      <PageHero
        title="Photo Gallery"
        subtitle="Explore campus life, events, workshops, and memorable moments from the Guru learning community."
        image={images.gallery.hero}
        breadcrumb="Gallery"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Photo Collection" subtitle="A visual journey through our vibrant learning environment." />
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`px-5 py-2 text-sm font-bold uppercase tracking-wide transition-all rounded-full ${
                  active === f
                    ? 'bg-guru-orange text-white shadow-md'
                    : 'bg-guru-bg text-guru-navy hover:bg-guru-navy hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ImageMasonry images={images.gallery.masonry} columns={3} />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Campus Life" subtitle="Where learning meets collaboration and creativity." />
          <div className="grid lg:grid-cols-3 gap-8">
            {images.gallery.campus.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.12}>
                <motion.div whileHover={{ y: -8 }} className="overflow-hidden shadow-lg">
                  <img src={src} alt="" className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="p-5 bg-white border-t-4 border-guru-orange">
                    <h3 className="font-serif font-bold text-guru-navy uppercase">
                      {['Library & Study Halls', 'Modern Classrooms', 'Outdoor Campus'][i]}
                    </h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Event Highlights" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.gallery.events.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="relative overflow-hidden group"
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-guru-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white font-bold text-sm uppercase">
                      {['Workshop', 'Seminar', 'Graduation', 'Open Day'][i]}
                    </span>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Video Gallery" subtitle="Relive moments in motion." light />
          <div className="grid md:grid-cols-3 gap-8">
            {images.gallery.video.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative overflow-hidden group"
                >
                  <img src={src} alt="" className="w-full h-56 object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-guru-navy/40 group-hover:bg-guru-orange/50 transition-colors">
                    <span className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center text-white text-2xl">
                      ▶
                    </span>
                  </div>
                  <p className="absolute bottom-4 left-4 text-white font-bold text-sm">
                    {['Orientation Day', 'Science Fair', 'Art Exhibition'][i]}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Student Showcase"
            subtitle="Celebrating creativity and achievement from our talented community."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {images.gallery.masonry.slice(0, 8).map((src, i) => (
              <AnimatedSection key={`show-${i}`} delay={(i % 4) * 0.08}>
                <motion.img
                  src={src}
                  alt=""
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="w-full h-40 sm:h-52 object-cover shadow-md"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ParallaxCta
        title="Share Your Moments — Submit to Our Gallery"
        subtitle="Students and alumni — we'd love to feature your photos."
        image={images.gallery.hero}
        buttonLabel="Submit Photos"
      />
    </>
  )
}
