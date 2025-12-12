import React, { useState } from 'react'

const Post = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Fresh Organic Tomatoes Available',
      content: 'High-quality organic tomatoes harvested this morning. Perfect for salads and cooking.',
      author: 'Farm Fresh Co.',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Winter Vegetables Now in Stock',
      content: 'Get your winter vegetables including carrots, potatoes, and onions at great prices.',
      author: 'Green Valley Farm',
      date: '2024-01-14'
    }
  ])

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    author: ''
  })

  const handleInputChange = (e) => {
    setNewPost({
      ...newPost,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (newPost.title && newPost.content && newPost.author) {
      const post = {
        id: posts.length + 1,
        ...newPost,
        date: new Date().toISOString().split('T')[0]
      }
      setPosts([post, ...posts])
      setNewPost({ title: '', content: '', author: '' })
      alert('Post created successfully!')
    }
  }

  return (
    <div className="post-container">
      <h1>Posts</h1>
      
      <div className="create-post">
        <h3>Create New Post</h3>
        <form onSubmit={handleSubmit} className="post-form">
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            value={newPost.title}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={newPost.author}
            onChange={handleInputChange}
            required
          />
          <textarea
            name="content"
            placeholder="Post Content"
            value={newPost.content}
            onChange={handleInputChange}
            rows="4"
            required
          ></textarea>
          <button type="submit">Create Post</button>
        </form>
      </div>

      <div className="posts-list">
        <h3>Recent Posts</h3>
        {posts.map(post => (
          <div key={post.id} className="post-item">
            <h4>{post.title}</h4>
            <p className="post-meta">By {post.author} on {post.date}</p>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Post