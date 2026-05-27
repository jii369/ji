import { useParams, Link } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPost, getAdjacentPosts } from '../utils/posts'
import ImageModal from '../components/ImageModal'
import Newsletter from '../components/Newsletter'
import './ArticleDetail.css'

export default function ArticleDetail() {
  const { id } = useParams()
  const [modalSrc, setModalSrc] = useState(null)
  const [modalAlt, setModalAlt] = useState('')

  const article = getPost(id)
  const { prev, next } = getAdjacentPosts(id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const handleImageClick = (src, alt) => {
    setModalSrc(src)
    setModalAlt(alt || '')
  }

  const dateDisplay = article?.date
    ? new Date(article.date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
    : ''

  const components = useMemo(() => ({
    img: ({ src, alt }) => (
      <span
        className="detail__image-wrapper"
        onClick={() => handleImageClick(src, alt)}
      >
        <img src={src} alt={alt} className="detail__image" loading="lazy" />
        {alt && <span className="detail__image-caption">{alt}</span>}
      </span>
    ),
  }), [])

  if (!article) {
    return (
      <div className="page-enter detail detail--not-found">
        <div className="detail__inner">
          <h1>文章未找到</h1>
          <p>你寻找的文章可能已被移除。</p>
          <Link to="/articles" className="detail__back-link">返回文章列表</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter detail">
      <div className="detail__inner">
        <header className="detail__header">
          <Link to="/articles" className="detail__back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            返回
          </Link>
          <div className="detail__meta">
            <span>{dateDisplay}</span>
            <span className="detail__dot">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="detail__title">{article.title}</h1>
          <div className="detail__tags">
            {Array.isArray(article.tags)
              ? article.tags.map(tag => (
                  <span key={tag} className="detail__tag">{tag}</span>
                ))
              : null}
          </div>
        </header>
        <article className="detail__content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={components}
          >
            {article.content}
          </ReactMarkdown>
        </article>
        <div className="detail__footer">
          <div className="detail__divider" />
          <div className="detail__nav">
            {prev ? (
              <Link to={`/articles/${prev.id}`} className="detail__nav-link detail__nav-link--prev">
                <span className="detail__nav-label">上一篇</span>
                <span className="detail__nav-title">{prev.title}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link to={`/articles/${next.id}`} className="detail__nav-link detail__nav-link--next">
                <span className="detail__nav-label">下一篇</span>
                <span className="detail__nav-title">{next.title}</span>
              </Link>
            ) : <div />}
          </div>
        </div>
        <Newsletter />
      </div>
      {modalSrc && (
        <ImageModal src={modalSrc} alt={modalAlt} onClose={() => setModalSrc(null)} />
      )}
    </div>
  )
}
