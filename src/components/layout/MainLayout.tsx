import { Outlet } from 'react-router-dom'
import { TopBar } from './TopBar'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import { ColorSchemePanel } from '../theme/ColorSchemePanel'

export function MainLayout() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <TopBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ColorSchemePanel />
    </div>
  )
}
