import { images } from './images'

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Pages', path: '/pages' },
  { label: 'Courses', path: '/courses' },
  { label: 'News', path: '/news' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Community', path: '/community' },
]

export const heroSlides = [
  {
    title: 'Study With Group of Professionals',
    subtitle:
      'Join expert-led cohorts and master in-demand skills with structured learning paths.',
    cta: 'See List of Courses',
    image: images.home.hero[0],
  },
  {
    title: 'Learn the Best Way',
    subtitle:
      'We Coach Easy — premium courses designed for real-world career growth.',
    cta: 'Explore Courses',
    image: images.home.hero[1],
  },
  {
    title: 'Build Your Training Website',
    subtitle:
      'Innovative ideas, creative coaching, and trained faculty at your fingertips.',
    cta: 'Get Started',
    image: images.home.hero[2],
  },
]

export const features = [
  {
    title: 'We Coach Easy',
    subtitle: 'Learn the best Way',
    description:
      'Sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
    icon: 'network' as const,
  },
  {
    title: 'Creative Course',
    subtitle: 'Creative Coaching',
    description:
      'Doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.',
    icon: 'wand' as const,
  },
  {
    title: 'Innovative Idea',
    subtitle: 'Design your Course',
    description:
      'Accusantium doloremque laudantium, totam rem aperiam, eaque ipsa.',
    icon: 'lightbulb' as const,
  },
  {
    title: 'Trained Facility',
    subtitle: 'Get Everything Right',
    description:
      'Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.',
    icon: 'user' as const,
  },
]

export const team = [
  { name: 'Mickey Rorey', role: 'Founder', image: images.home.team[0] },
  { name: 'Damie Glendell', role: 'Co-Director', image: images.home.team[1] },
  { name: 'Jenny Sheen', role: 'Marketing Director', image: images.home.team[2] },
  { name: 'James Catwin', role: 'Art Director', image: images.home.team[3] },
]

export const stats = [
  { value: 3000, label: 'Learners Educated', suffix: '' },
  { value: 250, label: 'Categories Listed', suffix: '' },
  { value: 75, label: 'Languages Available', suffix: '' },
  { value: 1530, label: 'Courses Available', suffix: '' },
]

export const courses = [
  {
    title: 'Summer Holidays Education',
    image: images.home.courses[0],
    price: '$49',
    lessons: 12,
  },
  {
    title: 'Become a Dentist',
    image: images.home.courses[1],
    price: '$89',
    lessons: 24,
  },
  {
    title: 'Marketing Management',
    image: images.home.courses[2],
    price: '$59',
    lessons: 18,
  },
  {
    title: 'Beauty Spa & Fitness Training',
    image: images.home.courses[3],
    price: '$39',
    lessons: 10,
  },
  {
    title: 'Fitness Sport Training Gym',
    image: images.home.courses[4],
    price: '$45',
    lessons: 15,
  },
]

export const events = [
  {
    title: 'Fast Track Course Opening',
    date: '17 Sep 2019',
    excerpt:
      'Pellentesque ut porta libero. Curabitur non auctor nisi. Maecenas turpis diam, egestas eget dictum id.',
  },
  {
    title: 'Free Seminar at London',
    date: '15 Oct 2019',
    excerpt:
      'Quisque tortor nisi, tristique sit amet commodo vel, commodo at mauris. Vestibulum vel justo neque.',
  },
  {
    title: 'Welcoming 28th Batch',
    date: '24 Dec 2019',
    excerpt:
      'Morbi quis tellus erat, ac accumsan sapien. Nam sed nulla sed sapien porttitor vehicula.',
  },
]

export const blogPosts = [
  {
    title: 'Five Training Roles of the CEO',
    excerpt:
      'Cras venenatis erat ac massa ultricies, sollicitudin ullamcorper justo elementum. Donec eu molestie odio.',
    image: images.home.blog[0],
    date: '12 May 2019',
  },
  {
    title: 'Corporate Training Myths',
    excerpt:
      'Nam faucibus imperdiet lacus, vitae dictum leo non. Curabitur sed velit. Nunc tempor velit at purus.',
    image: images.home.blog[1],
    date: '28 Apr 2019',
  },
]

export const tabs = [
  {
    id: 'responsiveness',
    label: 'Responsiveness',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    content:
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
  },
  {
    id: 'graduates',
    label: 'Graduates',
    content:
      'Aliquam euismod feugiat est, congue elementum justo condimentum sit amet. Nullam vitae risus ut velit condimentum egestas vitae eget enim.',
  },
  {
    id: 'security',
    label: 'Security Features',
    content:
      'Nunc euismod nibh sit amet justo porta, at blandit metus bibendum. Nunc pharetra justo sed nulla imperdiet, quis adipiscing turpis bibendum.',
  },
]

export const footerLinks = {
  courses: ['All Courses', 'My Account', 'Instructors', 'Pricing'],
  support: ['Help Center', 'Documentation', 'Community', 'Contact'],
  company: ['About Us', 'Careers', 'Privacy Policy', 'Terms'],
}
