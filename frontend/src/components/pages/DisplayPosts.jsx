import React, { useEffect, useState } from "react";
import { getCurrentUser  } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const DisplayPosts = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  const user = getCurrentUser ();
  const navigate = useNavigate();

  const fetchPosts = async () => {
    try {
      const res = await fetch("http://localhost/blog-post/displaypost.php");
      const data = await res.json();
      if (data.success) setPosts(data.posts);
      else setError("Failed to load posts");
    } catch (err) {
      setError("Failed to load posts");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCommentSubmit = async (postId, commentText) => {
    if (!commentText) return alert("Comment cannot be empty");
    if (!user || user.id === 0) {alert("Login required")
      navigate("/login");
      return;
    };

    const formData = new FormData();
    formData.append("post_id", postId);
    formData.append("user_id", user.id);
    formData.append("comment", commentText);
    formData.append("user_name", user.user_name);

    try {
      const res = await fetch("http://localhost/blog-post/insertcomment.php", {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Invalid JSON response:", text);
        throw new Error("Server did not return valid JSON");
      }

      if (data.success) {
        alert("Comment added");
        fetchPosts(); // refresh comments
      } else {
        alert(data.error || "Failed to add comment");
      }
    } catch (error) {
      alert("Failed to add comment");
      console.error(error);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(`http://localhost/blog-post/deletepost.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post_id: postId }),
      });

      const data = await res.json();
      if (data.success) {
        alert("Post deleted successfully");
        fetchPosts();
      } else {
        alert(data.error || "Failed to delete post");
      }
    } catch (error) {
      alert("Error deleting post");
    }
  };

  const CommentsSection = ({ comments, postId, onCommentSubmit }) => {
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();
    onCommentSubmit(postId, commentText);
    setCommentText("");
  };

  return (
    <div className="comments-section">
      {/* Comments Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0 text-primary">
          <i className="fas fa-comments me-2"></i>
          Comments ({comments.length})
        </h5>
        <button 
          className="btn btn-sm btn-outline-primary rounded-pill"
          onClick={() => setShowComments(!showComments)}
        >
          <i className={`fas fa-chevron-${showComments ? 'up' : 'down'} me-1`}></i>
          {showComments ? 'Hide' : 'Show'}
        </button>
      </div>

      {/* Comments List */}
      {showComments && (
        <div className="comments-list mb-4">
          {comments.length === 0 ? (
            <div className="text-center py-4 bg-light rounded-3">
              <i className="fas fa-comment-slash text-muted fa-2x mb-2"></i>
              <p className="text-muted mb-0">No comments yet. Be the first to comment!</p>
            </div>
          ) : (
            <div className="max-height-200 overflow-auto">
              {comments.map((c) => (
                <div key={c.id} className="comment-item bg-light rounded-3 p-3 mb-2">
                  <div className="d-flex align-items-start">
                    <div className="bg-primary rounded-circle p-2 me-3">
                      <i className="fas fa-user text-white fa-sm"></i>
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1 text-primary">{c.user_name}</h6>
                      <p className="mb-0 text-dark">{c.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Comment Form */}
      <form onSubmit={submitHandler}>
        <div className="input-group">
          <span className="input-group-text bg-primary text-white border-0">
            <i className="fas fa-pen"></i>
          </span>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            required
            placeholder="Share your thoughts..."
            rows={2}
            className="form-control border-0"
            style={{ resize: 'none' }}
          />
          <button type="submit" className="btn btn-primary px-4">
            <i className="fas fa-paper-plane me-1"></i>Comment
          </button>
        </div>
      </form>
    </div>
  );
};

return (
  <div className="min-vh-100" style={{ background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 50%, #d4a5ff 100%)' }}
>
    <div className="container py-5">
      
      {/* Header Section */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="bg-white rounded-4 shadow-lg p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <div className="bg-primary rounded-circle p-3 me-3">
                  <i className="fas fa-blog text-white fa-lg"></i>
                </div>
                <div>
                  <h1 className="display-6 fw-bold text-primary mb-0">Blog Posts</h1>
                  <p className="text-muted mb-0">Discover amazing content from our community</p>
                </div>
              </div>
              <button 
                className="btn btn-outline-primary btn-lg rounded-pill px-4"
                onClick={() => navigate(`/dashboard/${user.id}`)}
              >
                <i className="fas fa-arrow-left me-2"></i>Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger rounded-4 shadow-sm mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* Posts Content */}
      {posts.length === 0 ? (
        <div className="text-center py-5">
          <div className="bg-white rounded-4 shadow-lg p-5">
            <i className="fas fa-file-alt text-muted fa-4x mb-4"></i>
            <h3 className="text-muted mb-3">No Posts Available</h3>
            <p className="text-muted">Start creating amazing content for your audience!</p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {posts.map((post) => (
            <div className="col-12" key={post.id}>
              <article className="card border-0 shadow-lg rounded-4 overflow-hidden post-card">

                {/* {title} */}
                <div className="card-header bg-white border-0">
                  <h2 className="display-6 fw-bold text-primary mb-0">{post.title}</h2>
                </div>

                {/* Post Image */}
                {post.image && (
                <img
                  src={`http://localhost/blog-post/image/${post.image}`}
                  alt={post.title}
                  className="img-fluid mb-3 rounded border-3 border-primary"
                  style={{ height: '300px', objectFit: 'cover' }}
                />
              )}
                
                {/* Post Content */}
                <div className="card-body p-5">
                  {!post.image && (
                    <div className="mb-4">
                      <span className="badge bg-primary px-3 py-2 rounded-pill mb-3">
                        {post.category_name}
                      </span>
                      <h2 className="display-6 fw-bold text-primary mb-0">{post.title}</h2>
                    </div>
                  )}
                  
                  <div className="d-flex justify-content-between align-items-center">
                <p className="text-muted mb-0">
                  <span className="badge bg-secondary">{post.category_name}</span>
                  <span className="ms-2">by <strong>{post.author_name}</strong></span>
                </p>
                  </div>
                  {/* content */}
                  <div className="d-flex justify-content-between align-items-center py-3 border-top">
                    <div className="d-flex align-items-center">
                      <div>
                        <p className="mb-0 text-muted">{post.content}</p>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="d-flex gap-2">
                      {user?.role === "author" && Number(user?.id) === Number(post.author_id) && (
                        <button 
                          className="btn btn-warning rounded-pill px-3"
                          onClick={() => navigate(`/editpost/${post.id}`)}
                        >
                          <i className="fas fa-edit me-1"></i>Edit
                        </button>
                      )}
                      {(user?.role === "author" || user?.role === "admin") &&
                        Number(user?.id) === Number(post.author_id) && (
                        <button 
                          className="btn btn-danger rounded-pill px-3"
                          onClick={() => handleDelete(post.id)}
                        >
                          <i className="fas fa-trash me-1"></i>Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Comments Section */}
                <div className="card-footer bg-white border-0 p-5 pt-0">
                  <CommentsSection
                    comments={post.comments || []}
                    postId={post.id}
                    onCommentSubmit={handleCommentSubmit}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>

    <style jsx>{`
      .post-card {
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        transform: translateY(0);
      }
      
      .post-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 25px 50px rgba(0,0,0,0.15) !important;
      }
      
      .comments-section {
        animation: fadeIn 0.5s ease-out;
      }
      
      .comment-item {
        transition: all 0.3s ease;
      }
      
      .comment-item:hover {
        background-color: #e3f2fd !important;
        transform: translateX(5px);
      }
      
      .max-height-200 {
        max-height: 200px;
      }
      
      .content-text {
        font-size: 1.1rem;
        line-height: 1.8;
      }
      
      .btn {
        transition: all 0.3s ease;
      }
      
      .btn:hover {
        transform: translateY(-2px);
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .card {
        animation: slideUp 0.6s ease-out;
      }
      
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `}</style>
  </div>
);
};

export default DisplayPosts;