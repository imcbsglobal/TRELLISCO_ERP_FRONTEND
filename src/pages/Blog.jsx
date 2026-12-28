// src/pages/Blog.jsx  (PUBLIC visitor page)
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { fetchPublicPosts } from '../api/blogApi'
import './Blog.scss'


/* ─────────────────────────────────────────────
   CATEGORIES — must match the backend's
   blog.models.CATEGORY_CHOICES and the admin
   dashboard's CATEGORY_OPTIONS exactly.
───────────────────────────────────────────── */
const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'company', label: 'Company' },
  { key: 'hrms', label: 'HRMS' },
  { key: 'restaurant', label: 'Restaurant' },
  { key: 'property', label: 'Property' },
  { key: 'gym', label: 'Gym' },
]

const CATEGORY_ACCENT = {
  company: '#7c3aed',
  hrms: '#1b46f5',
  restaurant: '#f4923b',
  property: '#1fa37e',
  gym: '#e2461f',
}

// A post's cover is only what the admin uploaded — no static fallback.
export function getPostCover(post) {
  return post.coverImage || null
}

/* ─────────────────────────────────────────────
   BLOG HERO + FILTER
───────────────────────────────────────────── */
function BlogHero({ active, onChange }) {
  return (
    <section className="blog-hero">
      <div className="blog-hero__topbar">
        <span className="blog-hero__eyebrow">
          OUR BLOG <i className="blog-hero__eyebrow-line" aria-hidden="true" />
        </span>

        <div className="blog-hero__heading">
          <h1 className="blog-hero__title">Insights for a Smarter Tomorrow</h1>
          <p className="blog-hero__subtitle">
            Product updates, industry trends, and practical guides to help you get the most
            out of Trellisco.
          </p>
        </div>

        <a href="#" className="blog-hero__viewall">
          VIEW ALL ARTICLES <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <div className="blog-hero__tabs" role="tablist">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            role="tab"
            aria-selected={cat.key === active}
            className={`blog-hero__tab${cat.key === active ? ' blog-hero__tab--active' : ''}`}
            onClick={() => onChange(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   POST CARDS
───────────────────────────────────────────── */
function PostCover({ post }) {
  const cover = getPostCover(post)
  const accent = CATEGORY_ACCENT[post.category] || CATEGORY_ACCENT.company
  return (
    <div className="blog-card__cover" style={{ '--accent': accent }}>
      {cover ? (
        <img src={cover} alt={post.coverImageAlt || post.title} loading="lazy" />
      ) : (
        <span className="blog-card__cover-placeholder" aria-hidden="true" />
      )}
    </div>
  )
}

function PostCard({ post }) {
  const accent = CATEGORY_ACCENT[post.category] || CATEGORY_ACCENT.company
  return (
    <Link to={`/blog/${post.slug}`} className="blog-card">
      <PostCover post={post} />
      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span className="blog-card__category" style={{ color: accent }}>
            {post.categoryLabel}
          </span>
          <span className="blog-card__dot" aria-hidden="true">&middot;</span>
          <span>{post.date}</span>
          {post.readTime && (
            <>
              <span className="blog-card__dot" aria-hidden="true">&middot;</span>
              <span>{post.readTime}</span>
            </>
          )}
        </div>
        <h3 className="blog-card__title">{post.title}</h3>
        {post.excerpt && <p className="blog-card__excerpt">{post.excerpt}</p>}
      </div>
    </Link>
  )
}

function BlogGrid({ posts }) {
  // Featured posts float to the top, everything else keeps its order.
  const ordered = [...posts].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

  return (
    <section className="blog-grid">
      <div className="blog-grid__inner">
        {ordered.length > 0 ? (
          <div className="blog-grid__cards">
            {ordered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="blog-grid__empty">No posts in this category yet.</p>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
function Blog() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchPublicPosts()
        if (cancelled) return
        setPosts(Array.isArray(data) ? data : data.results || [])
      } catch (err) {
        if (!cancelled) setError('Could not load posts.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const filteredPosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((post) => post.category === activeCategory)

  return (
    <>
      <Nav />
      <BlogHero active={activeCategory} onChange={setActiveCategory} />

      {loading ? (
        <p className="blog-grid__empty">Loading articles…</p>
      ) : error ? (
        <p className="blog-grid__empty">{error}</p>
      ) : (
        <BlogGrid posts={filteredPosts} />
      )}

      <Footer />
    </>
  )
}

export default Blog