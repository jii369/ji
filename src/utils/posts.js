const modules = import.meta.glob('/src/posts/*.md', { query: '?raw', import: 'default', eager: true })

function parseDate(str) {
  const m = str.match(/(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return 0
  return new Date(+m[1], +m[2] - 1, +m[3]).getTime()
}

function parseFrontmatter(raw) {
  const lines = raw.split('\n')
  if (lines[0] !== '---') return { data: {}, content: raw }

  const end = lines.indexOf('---', 1)
  if (end === -1) return { data: {}, content: raw }

  const fm = lines.slice(1, end).join('\n')
  const content = lines.slice(end + 1).join('\n').trim()

  const data = {}
  fm.split('\n').forEach(line => {
    const ci = line.indexOf(':')
    if (ci === -1) return
    const key = line.slice(0, ci).trim()
    let val = line.slice(ci + 1).trim()
    // Parse array-like values: "a, b, c" → ["a", "b", "c"]
    if (val.includes(',')) {
      val = val.split(',').map(s => s.trim()).filter(Boolean)
    }
    data[key] = val
  })

  return { data, content }
}

const posts = Object.entries(modules)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw)
    const id = path.split('/').pop().replace('.md', '')
    return { id, ...data, content }
  })
  .sort((a, b) => parseDate(b.date) - parseDate(a.date))

export const allTags = [...new Set(posts.flatMap(p => p.tags))]

export function getPost(id) {
  return posts.find(p => p.id === id) || null
}

export function getAdjacentPosts(id) {
  const idx = posts.findIndex(p => p.id === id)
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx < posts.length - 1 ? posts[idx + 1] : null,
  }
}

export default posts
