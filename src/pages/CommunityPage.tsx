import { motion } from 'framer-motion'
import { MessageCircle, Users, Calendar, Award } from 'lucide-react'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { ImageCard } from '../components/pages/ImageCard'
import { SplitSection } from '../components/pages/SplitSection'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'
import { images } from '../data/images'

const forums = [
  { title: 'Course Discussions', posts: 1240, desc: 'Ask questions and share insights with fellow learners.' },
  { title: 'Study Groups', posts: 856, desc: 'Find partners for collaborative learning sessions.' },
  { title: 'Career Advice', posts: 632, desc: 'Get guidance from mentors and industry professionals.' },
]

const members = [
  { name: 'Alex Turner', role: 'Top Contributor', badge: 'Gold' },
  { name: 'Maria Santos', role: 'Instructor', badge: 'Pro' },
  { name: 'David Kim', role: 'Student Leader', badge: 'Silver' },
  { name: 'Rachel Green', role: 'Mentor', badge: 'Gold' },
  { name: 'Tom Wilson', role: 'Alumni', badge: 'Bronze' },
  { name: 'Nina Patel', role: 'Moderator', badge: 'Pro' },
]

const meetups = [
  { title: 'NYC Learning Meetup', date: 'Mar 15, 2025', location: 'Manhattan' },
  { title: 'London EdTech Summit', date: 'Apr 22, 2025', location: 'Kings Cross' },
  { title: 'SF Design Workshop', date: 'May 10, 2025', location: 'SoMa District' },
  { title: 'Berlin Hack Night', date: 'Jun 5, 2025', location: 'Mitte' },
]

const groups = ['Developers', 'Designers', 'Business', 'Health Sciences']

function CommunityStat({ value, label }: { value: number; label: string }) {
  const { ref, inView } = useInView(0.3)
  const count = useCountUp(value, inView)
  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-4xl font-black text-guru-orange">{count.toLocaleString()}+</p>
      <p className="mt-2 text-sm font-bold uppercase text-guru-navy">{label}</p>
    </div>
  )
}

export function CommunityPage() {
  return (
    <>
      <PageHero
        title="Community"
        subtitle="Connect with learners, instructors, and alumni. Share knowledge, join groups, and grow together."
        image={images.community.hero}
        breadcrumb="Community"
      />

      <section className="py-16 lg:py-20 bg-guru-bg border-b border-guru-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            <CommunityStat value={12500} label="Active Members" />
            <CommunityStat value={3400} label="Daily Posts" />
            <CommunityStat value={180} label="Study Groups" />
            <CommunityStat value={45} label="Countries" />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Discussion Forums" subtitle="Join conversations that matter to your learning journey." />
          <div className="grid lg:grid-cols-3 gap-8">
            {forums.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-guru-bg overflow-hidden h-full flex flex-col"
                >
                  <img
                    src={images.community.forums[i]}
                    alt=""
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-guru-orange mb-2">
                      <MessageCircle size={18} />
                      <span className="text-xs font-bold uppercase">{f.posts} posts</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-guru-navy">{f.title}</h3>
                    <p className="mt-3 text-sm text-guru-muted flex-1">{f.desc}</p>
                    <a href="#" className="mt-4 text-xs font-bold uppercase text-guru-orange hover:text-guru-navy transition-colors">
                      Join Discussion →
                    </a>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Member Spotlight" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {members.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.08}>
                <motion.div whileHover={{ scale: 1.05 }} className="text-center bg-white p-4 shadow-sm">
                  <img
                    src={images.community.members[i]}
                    alt={m.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-guru-orange"
                  />
                  <h3 className="mt-3 font-serif text-sm font-bold text-guru-navy">{m.name}</h3>
                  <p className="text-xs text-guru-muted">{m.role}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 bg-guru-orange/10 text-guru-orange text-xs font-bold">
                    {m.badge}
                  </span>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Upcoming Meetups" subtitle="Connect in person at events near you." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {meetups.map((m, i) => (
              <ImageCard
                key={m.title}
                image={images.community.meetups[i]}
                title={m.title}
                description={`${m.date} · ${m.location}`}
                badge="RSVP"
                delay={i * 0.1}
                aspect="aspect-video"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Community Groups" subtitle="Find your tribe and learn together." light />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {groups.map((g, i) => (
              <AnimatedSection key={g} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative h-56 overflow-hidden group cursor-pointer"
                >
                  <img
                    src={images.community.groups[i]}
                    alt={g}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-guru-orange/0 group-hover:bg-guru-orange/60 transition-colors flex items-center justify-center">
                    <h3 className="font-serif text-lg font-bold text-white uppercase opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                      <Users size={20} />
                      {g}
                    </h3>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SplitSection
        title="Join the Guru Community"
        paragraphs={[
          'Create your free profile to access forums, study groups, meetups, and exclusive member resources.',
          'Earn badges, climb leaderboards, and connect with 12,000+ learners who share your passion for growth.',
        ]}
        image={images.community.hero}
        imageRight
        cta={{ label: 'Sign Up Free', href: '#' }}
        bg="gray"
      />

      <section className="py-12 bg-white border-t border-guru-border">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap justify-center gap-10">
          {[
            { Icon: MessageCircle, label: 'Live Chat Support' },
            { Icon: Users, label: 'Peer Mentoring' },
            { Icon: Calendar, label: 'Event Calendar' },
            { Icon: Award, label: 'Achievement Badges' },
          ].map(({ Icon, label }) => (
            <span key={label} className="flex items-center gap-2 text-sm font-bold uppercase text-guru-navy">
              <Icon size={20} className="text-guru-orange" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <ParallaxCta
        title="Become Part of Something Bigger"
        subtitle="Learning is better together — join Guru Community today."
        image={images.community.hero}
        buttonLabel="Create Account"
      />
    </>
  )
}
