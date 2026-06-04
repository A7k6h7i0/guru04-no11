import { motion } from 'framer-motion'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { SplitSection } from '../components/pages/SplitSection'
import { ImageCard } from '../components/pages/ImageCard'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { images } from '../data/images'

const services = [
  { title: 'About Us', desc: 'Discover our mission to transform online education worldwide.' },
  { title: 'Our Team', desc: 'Meet the passionate educators and developers behind Guru.' },
  { title: 'Pricing Plans', desc: 'Flexible plans for individuals, schools, and enterprises.' },
  { title: 'FAQ', desc: 'Answers to the most common questions about our platform.' },
  { title: 'Contact', desc: 'Reach out — we respond within 24 hours on business days.' },
  { title: 'Careers', desc: 'Join our growing team and shape the future of learning.' },
]

const milestones = [
  { year: '2014', title: 'Guru Launched', text: 'First LMS theme released on ThemeForest.' },
  { year: '2017', title: '50K Students', text: 'Reached milestone of fifty thousand active learners.' },
  { year: '2020', title: 'Global Expansion', text: 'Partnerships with universities across 40 countries.' },
]

export function PagesPage() {
  return (
    <>
      <PageHero
        title="Site Pages"
        subtitle="Explore everything Guru has to offer — from about us to pricing, contact, and more."
        image={images.pages.hero}
        breadcrumb="Pages"
      />

      <SplitSection
        title="About Guru LMS"
        paragraphs={[
          'Guru is a powerful learning management system built for educators who want a professional, corporate-grade online presence.',
          'We combine clean design with Sensei-compatible course structures, WooCommerce integration, and community features — all in one cohesive experience.',
        ]}
        image={images.pages.about}
        cta={{ label: 'Learn More', href: '/courses' }}
      />

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Explore Our Pages"
            subtitle="Quick access to essential information and resources."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <ImageCard
                key={s.title}
                image={images.pages.services[i]}
                title={s.title}
                description={s.desc}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Journey" subtitle="Milestones that shaped Guru into a leading education theme." />
          <div className="grid lg:grid-cols-3 gap-10">
            {milestones.map((m, i) => (
              <AnimatedSection key={m.year} delay={i * 0.15}>
                <motion.div whileHover={{ y: -6 }} className="relative">
                  <img
                    src={images.pages.timeline[i]}
                    alt=""
                    className="w-full h-56 object-cover mb-6 shadow-lg"
                  />
                  <span className="text-guru-orange font-bold text-2xl font-serif">{m.year}</span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-guru-navy uppercase">{m.title}</h3>
                  <p className="mt-3 text-sm text-guru-muted leading-relaxed">{m.text}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Trusted Partners"
            subtitle="Collaborating with industry leaders to deliver world-class education."
            light
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {images.pages.partners.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.1}>
                <motion.img
                  src={src}
                  alt=""
                  whileHover={{ scale: 1.05, opacity: 1 }}
                  className="w-full h-40 object-cover opacity-80 hover:opacity-100 transition-opacity"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SplitSection
        title="Get In Touch"
        paragraphs={[
          'Have questions about licensing, custom development, or enterprise plans? Our support team is ready to help.',
          'Visit our help center or send us a message — we typically respond within one business day.',
        ]}
        image={images.pages.services[3]}
        imageRight
        cta={{ label: 'Contact Us', href: '#' }}
        bg="gray"
      />

      <ParallaxCta
        title="Ready to Build Your Education Website?"
        subtitle="Choose Guru and launch your LMS in minutes."
        image={images.pages.hero}
        buttonLabel="View Courses"
        buttonHref="/courses"
      />
    </>
  )
}
