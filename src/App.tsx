import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Podcast from './pages/Podcast'
import EpisodeDetail from './pages/EpisodeDetail'
import Blog from './pages/Blog'
import BlogPostPage from './pages/BlogPost'
import Support from './pages/Support'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/podcast" element={<Podcast />} />
          <Route path="/podcast/:slug" element={<EpisodeDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/unterstuetzen" element={<Support />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/impressum" element={<Legal kind="impressum" />} />
          <Route path="/datenschutz" element={<Legal kind="datenschutz" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
