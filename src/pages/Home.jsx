import posts from '../utils/posts'
import ArticleCard from '../components/ArticleCard'
import Newsletter from '../components/Newsletter'
import './Home.css'

export default function Home() {
  const latest = posts.slice(0, 4)

  return (
    <div className="page-enter home">
      <section className="hero">
        <h1 className="hero__title">默然集</h1>
        <p className="hero__subtitle">
          关于设计、阅读与科技慢生活的思考笔记
        </p>
      </section>
      <section className="home-posts">
        <div className="home-posts__header">
          <h2 className="home-posts__title">最新文章</h2>
          <span className="home-posts__divider" />
        </div>
        {latest.map((article, i) => (
          <div key={article.id} className="home-posts__item" style={{ animationDelay: `${i * 0.12}s` }}>
            <ArticleCard article={article} />
          </div>
        ))}
      </section>
      <Newsletter />
    </div>
  )
}
