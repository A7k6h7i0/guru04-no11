import { motion } from 'framer-motion'
import { ShoppingBag, Truck, Shield, RefreshCw } from 'lucide-react'
import { PageHero } from '../components/pages/PageHero'
import { SectionHeading } from '../components/pages/SectionHeading'
import { ImageCard } from '../components/pages/ImageCard'
import { SplitSection } from '../components/pages/SplitSection'
import { ParallaxCta } from '../components/pages/ParallaxCta'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { images } from '../data/images'

const products = [
  { title: 'Complete LMS Bundle', price: '$199', desc: 'Full access to all premium course materials and resources.' },
  { title: 'Design Masterclass Kit', price: '$89', desc: 'Templates, guides, and video lessons for creative professionals.' },
  { title: 'Business Strategy eBook', price: '$29', desc: 'Digital handbook with case studies from top educators.' },
  { title: 'Science Lab Manual', price: '$45', desc: 'Interactive experiments and printable worksheets included.' },
  { title: 'Kids Learning Pack', price: '$59', desc: 'Fun activities and colorful workbooks for young learners.' },
  { title: 'Certification Prep Set', price: '$129', desc: 'Practice tests and study plans for professional exams.' },
]

const categories = ['Books & eBooks', 'Course Bundles', 'Merchandise', 'Digital Tools']

export function ShopPage() {
  return (
    <>
      <PageHero
        title="Education Shop"
        subtitle="Browse premium learning materials, course bundles, and digital resources crafted for students and educators."
        image={images.shop.hero}
        breadcrumb="Shop"
      />

      {/* Section 1: Featured products */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Featured Products"
            subtitle="Hand-picked educational products loved by thousands of learners worldwide."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <ImageCard
                key={p.title}
                image={images.shop.products[i]}
                title={p.title}
                description={p.desc}
                badge={p.price}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Categories */}
      <section className="py-16 lg:py-24 bg-guru-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Shop by Category" subtitle="Find exactly what you need across our curated collections." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden h-72 cursor-pointer"
                >
                  <img
                    src={images.shop.categories[i]}
                    alt={cat}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-guru-navy/50 group-hover:bg-guru-navy/30 transition-colors" />
                  <h3 className="absolute bottom-6 left-6 font-serif text-xl font-bold text-white uppercase">
                    {cat}
                  </h3>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Special offer split */}
      <SplitSection
        title="Limited Time Offer"
        paragraphs={[
          'Get 30% off on all course bundles this season. Perfect for schools and training centers upgrading their digital library.',
          'Free shipping on orders over $75. All products include lifetime updates and dedicated support from our team.',
        ]}
        image={images.shop.offer}
        imageRight
        cta={{ label: 'Shop Now', href: '#' }}
        bg="gray"
      />

      {/* Section 4: Trust badges */}
      <section className="py-16 lg:py-20 bg-guru-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Shop With Guru"
            subtitle="Secure checkout, fast delivery, and satisfaction guaranteed on every order."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { Icon: ShoppingBag, label: '10K+ Products', text: 'Vast catalog of learning resources' },
              { Icon: Truck, label: 'Fast Shipping', text: 'Worldwide delivery in 3–7 days' },
              { Icon: Shield, label: 'Secure Payment', text: 'Encrypted transactions always' },
              { Icon: RefreshCw, label: 'Easy Returns', text: '30-day hassle-free refund policy' },
            ].map(({ Icon, label, text }, i) => (
              <AnimatedSection key={label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 border border-white/20 hover:border-guru-orange transition-colors"
                >
                  <Icon className="mx-auto text-guru-orange mb-4" size={40} strokeWidth={1.2} />
                  <h3 className="font-serif text-lg font-bold text-white uppercase">{label}</h3>
                  <p className="mt-2 text-sm text-white/70">{text}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Best sellers showcase */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Best Sellers This Month" />
          <div className="grid lg:grid-cols-2 gap-8">
            <AnimatedSection>
              <motion.img
                src={images.shop.products[0]}
                alt=""
                whileHover={{ scale: 1.02 }}
                className="w-full h-80 lg:h-full object-cover shadow-xl"
              />
            </AnimatedSection>
            <div className="grid grid-cols-2 gap-4">
              {images.shop.products.slice(1, 5).map((src, i) => (
                <AnimatedSection key={src} delay={i * 0.1}>
                  <motion.img
                    src={src}
                    alt=""
                    whileHover={{ scale: 1.05 }}
                    className="w-full h-40 object-cover shadow-md"
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <ParallaxCta
        title="Start Shopping Today — Unlock Your Learning Potential"
        subtitle="Join 50,000+ educators who trust Guru for quality materials."
        image={images.shop.hero}
        buttonLabel="View All Products"
      />
    </>
  )
}
