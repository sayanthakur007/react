import React, { useEffect, useState } from 'react'

const App = () => {

  const [post, setPost] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuerry, setSearchQuerry] = useState('')
  const [visibleCount, setVisibleCount] = useState(25)

  async function fetchData() {
    try {
      setIsLoading(true)
      setError(null)
      const res = await fetch('https://jsonplaceholder.typicode.com/posts')

      if (!res.ok) throw new Error('404 not found')
      const data = await res.json()
      setPost(data)
    }
    catch (error) {
      setError(error.message)
    }
    finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredPosts = post.filter((e) => e.title.toLowerCase().includes(searchQuerry.toLowerCase()))

  const visiblePost = filteredPosts.slice(0, visibleCount)

  
  if (isLoading) return <p>Loading...</p>
  if (error) return <div><p>{error}</p><button onClick={fetchData}>Retry</button></div>

  return (
    <div>
      <input type="text" name='search' value={searchQuerry} onChange={(e) => {
        setSearchQuerry(e.target.value)
        setVisibleCount(25)
      }} />

      <h4>Showing {visiblePost.length} of {filteredPosts.length} posts</h4>

      <div>
        {visiblePost.map(post => {
          return <div key={post.id}>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
          </div>
        })

        }
      </div>

      <div>
      { visibleCount < filteredPosts.length && <button onClick={() => {
          setVisibleCount(prev => prev + 10)
        }}>Load more</button>}
      </div>

    </div>
  )
}

export default App
