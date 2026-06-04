import { motion } from 'framer-motion'
import { blogPosts } from '../../data/content'
import { AnimatedSection } from '../ui/AnimatedSection'

export function Blog() {
  return (
    <section id="blog" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-guru-navy uppercase tracking-wide">
            Our Blog
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-guru-orange" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogPosts.map((post, index) => (
            <AnimatedSection key={post.title} delay={index * 0.15}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group flex flex-col sm:flex-row gap-6 bg-guru-bg overflow-hidden"
              >
                <div className="sm:w-2/5 overflow-hidden shrink-0">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-48 sm:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:py-8 flex flex-col justify-center">
                  <time className="text-xs font-bold uppercase tracking-widest text-guru-orange">
                    {post.date}
                  </time>
                  <h3 className="mt-2 font-serif text-xl font-bold text-guru-navy group-hover:text-guru-orange transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-guru-muted leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <a
                    href="#"
                    className="mt-4 text-xs font-bold uppercase tracking-widest text-guru-navy hover:text-guru-orange transition-colors"
                  >
                    Continue Reading →
                  </a>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
