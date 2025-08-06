import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";

const EditPost = () => {
  const [formDataState, setFormData] = useState({
    title: "",
    content: "",
    category: "",
    image: null,
  });

  const navigate = useNavigate();
  const { id: postId } = useParams();
  const user = getCurrentUser();  // fetch logged-in user info
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Fetch categories on mount
  useEffect(() => {
    fetch("http://localhost/blog-post/getcategories.php")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCategories(data.categories);
      });
  }, []);

  // Fetch existing post data
  useEffect(() => {
    if (!postId) return;
    fetch(`http://localhost/blog-post/insertpost.php?post_id=${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          title: data.title || "",
          content: data.content || "",
          category: data.category_id || "",
          image: null, // file input stays empty initially
        });
      });
  }, [postId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  console.log("Editing post ID:", postId); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("post_id", parseInt(postId));
    formData.append("title", formDataState.title);
    formData.append("content", formDataState.content);
    formData.append("category", parseInt(formDataState.category));
    formData.append("author_id", user.id);  // include author_id from logged in user

    if (formDataState.image) {
      formData.append("image", formDataState.image);
    }
    for (let pair of formData.entries()) {
  console.log(pair[0], ":", pair[1]);
}
    try {
      const res = await fetch("http://localhost/blog-post/editpost.php", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        alert("Post updated successfully");
        navigate(`/displaypost/${user.id}`);
      } else {
        alert(data.error || "Failed to update post");
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center" >
  <div className="container py-5">
    <div className="row justify-content-center">
      <div className="col-lg-8 col-xl-7">
        
        {/* Form Card */}
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
          
          {/* Header */}
          <div className="card-header text-white text-center py-4 border-0"
               style={{ 
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 borderRadius: '1.5rem 1.5rem 0 0'
               }}>
            <div className="d-flex align-items-center justify-content-center mb-2">
              <div className="rounded-circle p-2 me-3" 
                   style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <i className="fas fa-edit fa-lg text-white"></i>
              </div>
              <h2 className="mb-0 fw-bold text-white">Update Post</h2>
            </div>
            <p className="mb-0 text-white" style={{ opacity: 0.9 }}>
              Edit and enhance your content
            </p>
          </div>
          
          {/* Form Body */}
          <div className="card-body p-5">
            <form method="POST" encType="multipart/form-data" onSubmit={handleSubmit}>
              
              {/* Title Field */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  id="title"
                  name="title"
                  placeholder="Enter post title"
                  value={formDataState.title}
                  onChange={handleChange}
                  required
                  style={{ 
                    borderRadius: '12px',
                    border: '2px solid #e9ecef',
                    transition: 'all 0.3s ease'
                  }}
                />
                <label htmlFor="title" className="text-muted">
                  <i className="fas fa-heading me-2"></i>Post Title
                </label>
              </div>

              {/* Content Field */}
              <div className="form-floating mb-4">
                <textarea
                  className="form-control"
                  id="content"
                  name="content"
                  placeholder="Write your content here..."
                  value={formDataState.content}
                  onChange={handleChange}
                  required
                  style={{ 
                    height: '160px',
                    borderRadius: '12px',
                    border: '2px solid #e9ecef',
                    transition: 'all 0.3s ease',
                    resize: 'vertical'
                  }}
                ></textarea>
                <label htmlFor="content" className="text-muted">
                  <i className="fas fa-pen me-2"></i>Post Content
                </label>
              </div>

              {/* Category Field */}
              <div className="form-floating mb-4">
                <select
                  className="form-select form-select-lg"
                  id="category"
                  name="category"
                  value={formDataState.category}
                  onChange={handleChange}
                  required
                  style={{ 
                    borderRadius: '12px',
                    border: '2px solid #e9ecef',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <option value="">Choose a category...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <label htmlFor="category" className="text-muted">
                  <i className="fas fa-tags me-2"></i>Category
                </label>
              </div>

              {/* Image Upload Field */}
              <div className="mb-4">
                <label className="form-label text-muted fw-semibold mb-3">
                  <i className="fas fa-image me-2"></i>Update Image (Optional)
                </label>
                <div className="position-relative">
                  <input
                    type="file"
                    className="form-control form-control-lg"
                    id="image"
                    name="image"
                    onChange={handleChange}
                    accept="image/*"
                    style={{ 
                      borderRadius: '12px',
                      border: '2px dashed #667eea',
                      backgroundColor: '#f8f9ff',
                      transition: 'all 0.3s ease',
                      padding: '1rem'
                    }}
                  />
                  <div className="position-absolute top-50 start-50 translate-middle pointer-events-none text-muted">
                    <i className="fas fa-cloud-upload-alt fa-lg me-2"></i>
                    <span>Click to select new image</span>
                  </div>
                </div>
                <small className="text-muted mt-2 d-block">
                  <i className="fas fa-info-circle me-1"></i>
                  Supported formats: JPG, PNG, GIF (Max 5MB)
                </small>
              </div>

              {/* Action Buttons */}
              <div className="d-grid gap-3 mt-5">
                <button
                  type="submit"
                  className="btn btn-lg rounded-pill py-3"
                  style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    border: 'none',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-save me-2"></i>
                  Update Post
                </button>
                
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg rounded-pill py-3"
                  onClick={() => window.history.back()}
                  style={{
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-times me-2"></i>
                  Cancel Changes
                </button>
              </div>
            </form>
          </div>
          
          {/* Footer Info */}
          <div className="card-footer bg-light border-0 text-center py-3">
            <small className="text-muted">
              <i className="fas fa-lock me-1"></i>
              Your changes will be saved securely
            </small>
          </div>
        </div>
        
        {/* Additional Tips */}
        <div className="text-center mt-4">
          <div className="bg-white bg-opacity-90 rounded-4 p-3 shadow-sm">
            <small className="text-muted">
              <i className="fas fa-lightbulb me-1 text-warning"></i>
              <strong>Tip:</strong> Make sure your content is engaging and your image is high quality for better reach
            </small>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style jsx>{`
    .form-control:focus, .form-select:focus {
      border-color: #667eea !important;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important;
      transform: translateY(-2px);
    }
    
    .form-floating > .form-control:focus ~ label,
    .form-floating > .form-select:focus ~ label {
      color: #667eea !important;
    }
    
    .btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    }
    
    .btn-outline-secondary:hover {
      background-color: #6c757d;
      border-color: #6c757d;
      color: white;
    }
    
    input[type="file"]:hover {
      border-color: #667eea !important;
      background-color: #667eea !important;
      color: white;
    }
    
    input[type="file"]:hover + .position-absolute {
      color: white !important;
    }
    
    .card {
      animation: slideInUp 0.6s ease-out;
    }
    
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .form-floating {
      position: relative;
      transition: all 0.3s ease;
    }
    
    .form-floating:hover {
      transform: translateY(-1px);
    }
  `}</style>
</div>
  );
};

export default EditPost;
