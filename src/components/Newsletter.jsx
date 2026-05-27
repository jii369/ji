import { useState } from 'react'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  if (subscribed) {
    return (
      <div className="newsletter">
        <div className="newsletter__inner">
          <div className="newsletter__thank">
            <span className="newsletter__thank-icon">✓</span>
            <p>感谢订阅！你将收到最新的文章推送。</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="newsletter">
      <div className="newsletter__inner">
        <h3 className="newsletter__title">订阅通讯</h3>
        <p className="newsletter__desc">
          每月一封邮件，分享最近的阅读与思考。不打扰，有回响。
        </p>
        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter__input"
            placeholder="输入你的邮箱"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="newsletter__btn">订阅</button>
        </form>
      </div>
    </div>
  )
}
