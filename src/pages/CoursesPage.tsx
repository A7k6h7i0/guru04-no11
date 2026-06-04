import { motion } from 'framer-motion'
import { BookOpen, Clock, Users } from 'lucide-react'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { ImageCard } from '../components/pages/ImageCard'
import { SplitSection } from '../components/pages/SplitSection'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { images } from '../data/images'
import { courses as homeCourses } from '../data/content'

const categories = [
  'Business & Marketing',
  'Health & Medicine',
  'Technology & IT',
  'Arts & Design',
  'Fitness & Wellness',
]

const courseTitles = [
  'Summer Holidays Education',
  'Become a Dentist',
  'Marketing Management',
  'Beauty Spa Training',
  'Fitness Sport Gym',
  'Web Development Bootcamp',
  'Data Science Fundamentals',
  'Photography Masterclass',
]

const instructors = [
  { name: 'Dr. Sarah Mitchell', role: 'Lead Instructor', courses: 12 },
  { name: 'James Chen', role: 'Tech Specialist', courses: 8 },
  { name: 'Emma Rodriguez', role: 'Design Expert', courses: 15 },
  { name: 'Michael Brooks', role: 'Business Coach', courses: 10 },
  { name: 'Lisa Park', role: 'Health Sciences', courses: 7 },
]

const steps = [
  { step: '01', title: 'Browse Courses', text: 'Explore hundreds of courses across every discipline.' },
  { step: '02', title: 'Enroll & Learn', text: 'Access video lessons, quizzes, and downloadable resources.' },
  { step: '03', title: 'Track Progress', text: 'Monitor your dashboard and complete modules at your pace.' },
  { step: '04', title: 'Get Certified', text: 'Earn certificates recognized by employers worldwide.' },
]

export function CoursesPage() {
  return (
    <>
      <PageHero
        title="Our Courses"
        subtitle="Master new skills with expert-led courses, structured lessons, and interactive assessments."
        image={images.courses.hero}
        breadcrumb="Courses"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Course Categories" subtitle="Find your path across five major learning domains." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="group relative h-64 overflow-hidden cursor-pointer"
                >
                  <img
                    src={images.courses.categories[i]}
                    alt={cat}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-guru-navy/60 group-hover:bg-guru-orange/70 transition-colors flex items-end p-4">
                    <h3 className="font-serif text-sm font-bold text-white uppercase leading-tight">{cat}</h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="All Featured Courses" subtitle="Enroll today and start learning from industry experts." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {courseTitles.map((title, i) => (
              <ImageCard
                key={title}
                image={images.courses.featured[i]}
                title={title}
                description={`${homeCourses[i % homeCourses.length]?.lessons ?? 12} lessons · Self-paced`}
                badge={homeCourses[i % homeCourses.length]?.price ?? '$49'}
                delay={(i % 4) * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Meet Our Instructors" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {instructors.map((inst, i) => (
              <AnimatedSection key={inst.name} delay={i * 0.1}>
                <motion.div whileHover={{ y: -8 }} className="text-center group">
                  <div className="relative overflow-hidden rounded-full w-32 h-32 mx-auto border-4 border-guru-orange">
                    <img
                      src={images.courses.instructors[i]}
                      alt={inst.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="mt-4 font-serif font-bold text-guru-navy">{inst.name}</h3>
                  <p className="text-xs text-guru-orange uppercase tracking-wide">{inst.role}</p>
                  <p className="text-xs text-guru-muted mt-1">{inst.courses} courses</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SplitSection
        title="How Learning Works"
        paragraphs={[
          'Our Sensei-compatible course structure guides you from enrollment to certification with clear milestones.',
          'Each course includes video content, quizzes, assignments, and progress tracking — accessible on any device.',
        ]}
        image={images.courses.learning}
        imageRight
        bg="gray"
      />

      <section className="py-16 lg:py-24 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Your Learning Path" light subtitle="Four simple steps from beginner to certified professional." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <AnimatedSection key={s.step} delay={i * 0.12}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="p-6 border border-white/20 text-center"
                >
                  <span className="font-serif text-4xl font-black text-guru-orange">{s.step}</span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-white uppercase">{s.title}</h3>
                  <p className="mt-3 text-sm text-white/75">{s.text}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Student Success Stories" />
          <div className="grid lg:grid-cols-3 gap-8">
            {images.courses.success.map((src, i) => (
              <AnimatedSection key={src} delay={i * 0.15}>
                <motion.blockquote
                  whileHover={{ y: -6 }}
                  className="bg-guru-bg p-8 h-full flex flex-col"
                >
                  <img src={src} alt="" className="w-full h-48 object-cover mb-6" />
                  <p className="text-sm text-guru-muted italic flex-1">
                    &ldquo;Guru courses transformed my career. The structured lessons and supportive community made all the difference.&rdquo;
                  </p>
                  <footer className="mt-4 flex items-center gap-3 text-sm font-bold text-guru-navy">
                    <Users size={16} className="text-guru-orange" />
                    Graduate {i + 1}
                  </footer>
                </motion.blockquote>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-guru-muted">
            {[
              { Icon: BookOpen, label: '1,530+ Courses' },
              { Icon: Clock, label: 'Self-Paced Learning' },
              { Icon: Users, label: '3,000+ Graduates' },
            ].map(({ Icon, label }) => (
              <span key={label} className="flex items-center gap-2 text-sm font-bold uppercase">
                <Icon size={18} className="text-guru-orange" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ParallaxCta
        title="Enroll Today — Your Future Starts Here"
        subtitle="Join thousands of learners advancing their careers with Guru."
        image={images.courses.hero}
        buttonLabel="Browse All Courses"
      />
    </>
  )
}
