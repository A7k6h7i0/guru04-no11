import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../../data/content'

export function Hero() {
  return (
    <section id="home" className="relative">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: '.hero-prev',
          nextEl: '.hero-next',
        }}
        loop
        className="h-[520px] sm:h-[600px] lg:h-[680px]"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full w-full">
              <img
                src={slide.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-r from-white/95 via-white/70 to-white/20" />

              <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center">
                <motion.div
                  key={`${slide.title}-${index}`}
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-2xl"
                >
                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black uppercase leading-tight text-guru-navy tracking-tight">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-guru-muted text-base sm:text-lg max-w-lg leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="inline-block mt-8">
                    <Link
                      to="/courses"
                      className="inline-block px-8 py-4 bg-guru-navy text-white text-sm font-bold uppercase tracking-widest hover:bg-guru-navy-dark transition-colors shadow-lg"
                    >
                      {slide.cta}
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        aria-label="Previous slide"
        className="hero-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-guru-navy/80 text-white flex items-center justify-center hover:bg-guru-orange transition-colors hidden sm:flex"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="hero-next absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-guru-navy/80 text-white flex items-center justify-center hover:bg-guru-orange transition-colors hidden sm:flex"
      >
        <ChevronRight size={24} />
      </button>
    </section>
  )
}
