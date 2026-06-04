import { motion } from 'framer-motion'
import { Calendar, Play } from 'lucide-react'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { ImageCard } from '../components/pages/ImageCard'
import { SplitSection } from '../components/pages/SplitSection'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { images } from '../data/images'

const articles = [
  { title: 'Five Training Roles of the CEO', date: '12 May 2019', cat: 'Leadership' },
  { title: 'Corporate Training Myths Debunked', date: '28 Apr 2019', cat: 'Business' },
  { title: 'Online Learning Trends 2025', date: '15 Mar 2019', cat: 'EdTech' },
  { title: 'Building Engaging Course Content', date: '02 Feb 2019', cat: 'Teaching' },
  { title: 'Student Retention Strategies', date: '18 Jan 2019', cat: 'LMS' },
  { title: 'WooCommerce for Course Sales', date: '05 Dec 2018', cat: 'Commerce' },
]

const newsCategories = ['All News', 'Education', 'Technology', 'Events', 'Tips & Guides']

export function NewsPage() {
  return (
    <>
      <PageHero
        title="News & Updates"
        subtitle="Stay informed with the latest articles, announcements, and insights from the Guru education community."
        image={images.news.hero}
        breadcrumb="News"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Latest Articles" subtitle="Fresh stories from educators, students, and industry experts." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <ImageCard
                key={a.title}
                image={images.news.articles[i]}
                title={a.title}
                description={`${a.date} · ${a.cat}`}
                badge="Read"
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Editor's Picks" subtitle="Must-read stories hand-selected by our editorial team." />
          <div className="grid lg:grid-cols-3 gap-8">
            {images.news.editor.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.15}>
                <motion.article
                  whileHover={{ y: -8 }}
                  className="group bg-white overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-guru-navy text-white text-xs font-bold uppercase">
                      Featured
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-guru-navy group-hover:text-guru-orange transition-colors">
                      {articles[i].title}
                    </h3>
                    <p className="mt-2 text-sm text-guru-muted flex items-center gap-2">
                      <Calendar size={14} />
                      {articles[i].date}
                    </p>
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Video News"
            subtitle="Watch interviews, webinars, and campus highlights."
            light
          />
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="relative overflow-hidden group cursor-pointer"
            >
              <img src={images.news.video} alt="" className="w-full h-[400px] object-cover" />
              <div className="absolute inset-0 bg-guru-navy/50 group-hover:bg-guru-navy/30 transition-colors flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 rounded-full bg-guru-orange flex items-center justify-center shadow-2xl"
                >
                  <Play size={36} className="text-white ml-1" fill="white" />
                </motion.div>
              </div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-2xl font-bold">Guru Annual Summit 2025</h3>
                <p className="mt-2 text-white/80 text-sm">45 min · Keynote & panel discussions</p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Browse by Category" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {newsCategories.slice(1).map((cat, i) => (
              <AnimatedSection key={cat} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative h-48 overflow-hidden group cursor-pointer"
                >
                  <img
                    src={images.news.categories[i]}
                    alt={cat}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-guru-navy/50 flex items-center justify-center">
                    <h3 className="font-serif text-lg font-bold text-white uppercase">{cat}</h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SplitSection
        title="Subscribe to Our Newsletter"
        paragraphs={[
          'Be the first to know about new courses, discounts, and exclusive articles delivered to your inbox weekly.',
          'Join 25,000+ subscribers who stay ahead in education technology and online learning trends.',
        ]}
        image={images.news.articles[0]}
        imageRight
        cta={{ label: 'Subscribe Now', href: '#' }}
        bg="gray"
      />

      <ParallaxCta
        title="Never Miss an Update — Follow Guru News"
        subtitle="Breaking stories and expert insights, every week."
        image={images.news.hero}
        buttonLabel="Read All Articles"
      />
    </>
  )
}
