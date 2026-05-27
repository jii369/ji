import { Link } from 'react-router-dom'
import './ArticleCard.css'

export default function ArticleCard({ article }) {
  const dateDisplay = article.date
    ? new Date(article.date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
    : article.date

  return (
    <Link to={`/articles/${article.id}`} className="list-card">
      <time className="list-card__date">{dateDisplay}</time>
      <h2 className="list-card__title">{article.title}</h2>
      <p className="list-card__excerpt">{article.excerpt}</p>
      <div className="list-card__tags">
        {Array.isArray(article.tags)
          ? article.tags.map(tag => (
              <span key={tag} className="list-card__tag">{tag}</span>
            ))
          : null}
      </div>
    </Link>
  )
}
