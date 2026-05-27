import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import posts from '../utils/posts'
import './SearchModal.css'

export default function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const results = query.trim()
    ? posts.filter(p => {
        const q = query.toLowerCase()
        return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
      })
    : []

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-backdrop" />
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-input-wrap">
          <svg className="search-input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="搜索文章..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="search-close-btn" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {query.trim() && results.length === 0 && (
          <p className="search-empty">未找到相关文章</p>
        )}
        {results.length > 0 && (
          <div className="search-results">
            {results.map(article => (
              <Link
                key={article.id}
                to={`/articles/${article.id}`}
                className="search-result-item"
                onClick={onClose}
              >
                <span className="search-result-title">{article.title}</span>
                <span className="search-result-excerpt">{article.excerpt}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
