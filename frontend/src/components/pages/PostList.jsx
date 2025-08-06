// File: pages/PostList.jsx
import { useEffect, useState } from 'react';

export default function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost/blog-post/displaypost.php')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div className="container mt-5">
      <h2>All Posts</h2>
      {posts.map(post => (
        <div className="card mb-3" key={post.id}>
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <p className="card-text">{post.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}