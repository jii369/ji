import './About.css'

export default function About() {
  return (
    <div className="page-enter about">
      <div className="about__inner">
        <h1 className="about__name">关于</h1>
        <p className="about__bio">
          独立设计师、技术写作者。关注设计哲学、数字极简主义和深度阅读。
        </p>
        <div className="about__divider" />
        <p className="about__desc">
          这个博客记录我在设计、科技和阅读中的思考与发现。我相信好的设计是无声的，好的写作是有回响的。在这里，我尝试用文字捕捉那些在日常中被忽略的细节——一本旧书的批注、一次专注工作的心流、一件日用品的质感。
        </p>
        <p className="about__contact">
          如需联系，请发送邮件至 <a href="mailto:hello@example.com">hello@example.com</a>
        </p>
      </div>
    </div>
  )
}
