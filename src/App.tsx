import { Routes, Route } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { PagesPage } from './pages/PagesPage'
import { CoursesPage } from './pages/CoursesPage'
import { NewsPage } from './pages/NewsPage'
import { GalleryPage } from './pages/GalleryPage'
import { CommunityPage } from './pages/CommunityPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="pages" element={<PagesPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="community" element={<CommunityPage />} />
      </Route>
    </Routes>
  )
}

export default App
