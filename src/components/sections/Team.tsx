import { motion } from 'framer-motion'
import { Share2, MessageCircle, Users, Mail } from 'lucide-react'
import { team } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

export function Team() {
  return (
    <section className="py-16 lg:py-24 bg-guru-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-guru-navy uppercase tracking-wide">
            Our Team
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-guru-orange" />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <AnimatedSection key={member.name} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                <div className="relative overflow-hidden aspect-4/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-guru-navy/0 group-hover:bg-guru-navy/40 transition-colors duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2">
                      {[Share2, MessageCircle, Users, Mail].map((Icon, i) => (
                        <motion.a
                          key={i}
                          href="#"
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          className="w-9 h-9 rounded-full border-2 border-white/80 flex items-center justify-center text-white hover:bg-guru-orange hover:border-guru-orange transition-colors"
                        >
                          <Icon size={14} />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center border-t-4 border-guru-orange">
                  <h3 className="font-serif text-xl font-bold text-guru-navy">{member.name}</h3>
                  <p className="mt-1 text-sm uppercase tracking-widest text-guru-muted">
                    {member.role}
                  </p>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
