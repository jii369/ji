import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import About from './pages/About'
import SearchModal from './components/SearchModal'
import './App.css'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="app">
      <Navbar onSearchClick={() => setSearchOpen(true)} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="footer__inner">
          <span className="footer__copy">© 2026 默然集</span>
          <span className="footer__made">静观其变，从容书写</span>
        </div>
      </footer>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  )
}
