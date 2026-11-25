import { useEffect, useState } from 'react'
import PostCard from '../components/PostCard.jsx'


function HomePage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadPosts() {
      try {
        const response = await fetch('/api/posts')
        if(!response.ok) {
          throw new Error('Failed to load posts')
        }

        const data = await response.json()
        if (!ignore) {
          setPosts(data)
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message || 'Something went wrong')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadPosts()

    return () => {
      ignore = true
    }
  }, [])

  if (loading) return <p className="status-msg">Loading posts…</p>
  if (error) return <p className="status-msg error">{error}</p>

  return (
    <div className="blog-page">
      <div className="page-heading">
        <p className="eyebrow">Blog</p>
        <h1 className="page-title">All posts</h1>
        <p className="page-copy">
          TODO: Implement fetching posts from <code>/api/posts</code>.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="status-msg">No posts yet. Implement fetch logic in HomePage first.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post._id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default HomePage
