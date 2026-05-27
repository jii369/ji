import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { path: '/', label: '首页' },
  { path: '/articles', label: '文章' },
  { path: '/about', label: '关于' },
]

export default function Navbar({ onSearchClick }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          默然集
        </Link>
        <div className="navbar__right">
          <div className="navbar__links">
            {links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar__link${
                  location.pathname === link.path ? ' navbar__link--active' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button className="navbar__search" onClick={onSearchClick} aria-label="搜索">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
