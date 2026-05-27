import './TagBar.css'

export default function TagBar({ tags, activeTag, onTagChange }) {
  return (
    <div className="tagbar">
      <button
        className={`tagbar__btn${activeTag === '全部' ? ' tagbar__btn--active' : ''}`}
        onClick={() => onTagChange('全部')}
      >
        全部
      </button>
      {tags.map(tag => (
        <button
          key={tag}
          className={`tagbar__btn${activeTag === tag ? ' tagbar__btn--active' : ''}`}
          onClick={() => onTagChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
