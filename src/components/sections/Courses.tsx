import { motion } from 'framer-motion'
import { BookOpen, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import { courses } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

export function Courses() {
  return (
    <section id="courses" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-guru-navy uppercase tracking-wide">
            Our Featured Courses
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-guru-orange" />
        </AnimatedSection>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.courses-prev',
            nextEl: '.courses-next',
          }}
          loop
          className="!pb-4"
        >
          {courses.map((course) => (
            <SwiperSlide key={course.title}>
              <motion.article
                whileHover={{ y: -8 }}
                className="group bg-white border border-guru-border/80 overflow-hidden h-full shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative overflow-hidden aspect-4/3">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-guru-orange text-white text-xs font-bold uppercase">
                    {course.price}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-guru-navy group-hover:text-guru-orange transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between text-sm text-guru-muted">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} />
                      {course.lessons} Lessons
                    </span>
                    <span className="flex items-center gap-0.5 text-guru-orange">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" />
                      ))}
                    </span>
                  </div>
                  <a
                    href="#"
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-guru-navy hover:text-guru-orange transition-colors"
                  >
                    View Course →
                  </a>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center gap-3 mt-8">
          <button
            type="button"
            aria-label="Previous courses"
            className="courses-prev w-10 h-10 border border-guru-navy text-guru-navy flex items-center justify-center hover:bg-guru-navy hover:text-white transition-colors text-lg"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next courses"
            className="courses-next w-10 h-10 border border-guru-navy text-guru-navy flex items-center justify-center hover:bg-guru-navy hover:text-white transition-colors text-lg"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}
