import { Hero } from '../components/sections/Hero'
import { Newsletter } from '../components/sections/Newsletter'
import { Features } from '../components/sections/Features'
import { Team } from '../components/sections/Team'
import { Stats } from '../components/sections/Stats'
import { Courses } from '../components/sections/Courses'
import { Events } from '../components/sections/Events'
import { Blog } from '../components/sections/Blog'
import { InfoTabs } from '../components/sections/InfoTabs'
import { CtaBanner } from '../components/sections/CtaBanner'

export function HomePage() {
  return (
    <>
      <Hero />
      <Newsletter />
      <Features />
      <Team />
      <Stats />
      <Courses />
      <Events />
      <Blog />
      <InfoTabs />
      <CtaBanner />
    </>
  )
}
