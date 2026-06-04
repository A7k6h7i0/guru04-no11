import { pexels, portraits } from './imageUrls'

/** All section images — Pexels CDN, verified working */
export const images = {
  shop: {
    hero: pexels(1205651, 1920),
    products: [
      pexels(256541), // Complete LMS Bundle — books
      pexels(7681255), // Design Masterclass — creative workspace
      pexels(207691), // Business Strategy eBook
      pexels(3825587), // Science Lab Manual
      pexels(3197389), // Kids Learning Pack — classroom
      pexels(2566558), // Certification Prep — study
    ],
    categories: [
      pexels(256541, 800), // Books & eBooks
      pexels(4144222, 800), // Course Bundles — online learning
      pexels(207691, 800), // Merchandise
      pexels(196644, 800), // Digital Tools — laptop
    ],
    offer: pexels(4050289, 1200),
  },
  pages: {
    hero: pexels(3861969, 1920),
    about: pexels(5212658, 1200),
    services: [
      pexels(3184292, 600), // About Us — team meeting
      pexels(3182812, 600), // Our Team
      pexels(265087, 600), // Pricing Plans — business desk
      pexels(3183150, 600), // FAQ — office
      pexels(8475040, 600), // Contact
      pexels(7107432, 600), // Careers
    ],
    timeline: [
      pexels(2774556, 800), // Guru Launched — graduation
      pexels(1181396, 800), // 50K Students — classroom
      pexels(1105666, 800), // Global Expansion — conference
    ],
    partners: [
      pexels(3184339, 400), // Trusted Partners 1
      pexels(3183150, 400), // Trusted Partners 2
      pexels(3182812, 400),
      pexels(3184418, 400),
    ],
  },
  courses: {
    hero: pexels(4144222, 1920),
    categories: [
      pexels(3184292, 700), // Business
      pexels(3825587, 700), // Health
      pexels(196644, 700), // Technology
      pexels(7681255, 700), // Arts
      pexels(841130, 700), // Fitness
    ],
    featured: [
      pexels(3197389, 600), // Summer Holidays Education
      pexels(3825587, 600), // Become a Dentist — medical/lab
      pexels(3184292, 600), // Marketing Management
      pexels(2280549, 600), // Beauty Spa & Fitness
      pexels(841130, 600), // Fitness Sport Training Gym
      pexels(5905709, 600), // Data Science — study
      pexels(1181677, 600), // Web Development Bootcamp
      pexels(1205651, 600), // Photography / group learning
    ],
    instructors: [
      portraits.man1,
      portraits.man2,
      portraits.woman1,
      portraits.man3,
      portraits.woman2,
    ],
    learning: pexels(1205651, 1200),
    success: [
      pexels(2774556, 600), // Graduate 1
      pexels(4050289, 600), // Graduate 2
      pexels(1181396, 600), // Graduate 3
    ],
  },
  news: {
    hero: pexels(267885, 1920),
    articles: [
      pexels(3184292, 700),
      pexels(3182812, 700),
      pexels(3861969, 700),
      pexels(1105666, 700),
      pexels(5212345, 700),
      pexels(8199567, 700),
    ],
    editor: [
      pexels(4050289, 900),
      pexels(4144222, 900),
      pexels(1205651, 900),
    ],
    video: pexels(1105666, 1200), // Guru Annual Summit 2025
    categories: [
      pexels(256541, 600),
      pexels(196644, 600),
      pexels(2774556, 600),
      pexels(1181396, 600),
    ],
  },
  gallery: {
    hero: pexels(276267, 1920),
    masonry: [
      pexels(1205651, 600),
      pexels(4144222, 600),
      pexels(4050289, 600),
      pexels(3861969, 600),
      pexels(3197389, 600),
      pexels(2774556, 600),
      pexels(276267, 600),
      pexels(1181396, 600),
      pexels(2524365, 600),
      pexels(1190297, 600),
      pexels(207216, 600),
      pexels(256541, 600),
    ],
    campus: [
      pexels(207216, 800), // Library & Study Halls
      pexels(1181396, 800), // Modern Classrooms
      pexels(276267, 800), // Outdoor Campus
    ],
    events: [
      pexels(2774556, 600), // Event Highlights — graduation ceremony
      pexels(1105666, 600), // Seminar
      pexels(1181396, 600), // Open Day
      pexels(4050289, 600), // Workshop
    ],
    video: [
      pexels(1181396, 700), // Orientation Day
      pexels(1105666, 700), // Science Fair / summit
      pexels(2524365, 700), // Art Exhibition
    ],
  },
  community: {
    hero: pexels(4050289, 1920),
    forums: [
      pexels(1205651, 600),
      pexels(4144222, 600),
      pexels(4050289, 600),
    ],
    members: [
      portraits.man1,
      portraits.woman1,
      portraits.man4,
      portraits.woman3,
      portraits.man2,
      portraits.woman2,
    ],
    meetups: [
      pexels(2774556, 800),
      pexels(1105666, 800),
      pexels(4050289, 800),
      pexels(3861969, 800),
    ],
    groups: [
      pexels(196644, 600),
      pexels(7681255, 600),
      pexels(1205651, 600),
      pexels(4144222, 600),
    ],
  },
  home: {
    hero: [
      pexels(1205651, 1920),
      pexels(4144222, 1920),
      pexels(3861969, 1920),
    ],
    team: [
      portraits.man1,
      portraits.man2,
      portraits.woman1,
      portraits.man3,
    ],
    courses: [
      pexels(3197389, 600), // Summer Holidays Education
      pexels(3825587, 600),
      pexels(3184292, 600),
      pexels(2280549, 600),
      pexels(841130, 600), // Fitness Sport Training Gym
    ],
    blog: [
      pexels(3184292, 600),
      pexels(3182812, 600),
    ],
    cta: pexels(5212658, 1920),
  },
} as const
