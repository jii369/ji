import { useState } from 'react'
import posts, { allTags } from '../utils/posts'
import ArticleCard from '../components/ArticleCard'
import TagBar from '../components/TagBar'
import './Articles.css'

export default function Articles() {
  const [activeTag, setActiveTag] = useState('全部')

  const filtered = activeTag === '全部'
    ? posts
    : posts.filter(a => a.tags.includes(activeTag))

  return (
    <div className="page-enter articles">
      <div className="articles__inner">
        <header className="articles__header">
          <h1 className="articles__title">所有文章</h1>
          <p className="articles__desc">{posts.length} 篇</p>
        </header>
        <TagBar tags={allTags} activeTag={activeTag} onTagChange={setActiveTag} />
        {filtered.length > 0 ? (
          <div className="articles__list">
            {filtered.map((article, i) => (
              <div
                key={article.id}
                className="articles__item"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        ) : (
          <p className="articles__empty">该分类暂无文章</p>
        )}
      </div>
    </div>
  )
}
