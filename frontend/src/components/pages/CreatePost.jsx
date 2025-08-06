import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";

const CreatePost = () => {
  const [formDataState, setFormData] = useState({
  title: "",
  content: "",
  category: "",
  image: null,
  author_id: []
});

  const navigate = useNavigate();
  const user = getCurrentUser();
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
        else console.error("Category fetch error", data);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(); 

  formData.append("title", formDataState.title);
  formData.append("content", formDataState.content);
  formData.append("category", formDataState.category);
  formData.append("image", formDataState.image);
  formData.append("author_id", user.id);

  try {
    const res = await fetch("http://localhost/blog-post/insertpost.php", {
      method: "POST",
      body: formData,
      
    });

    const data = await res.json();
      console.log(data);
    if (data.success) {
      alert("Post created successfully");
      navigate(`/dashboard/${user.id}`);
    } else {
      alert(data.error || "Failed to create post");
    }
  } catch (err) {
    console.error("Error submitting form:", err);
  }
};


  return (
  <div className="container mt-4 mb-4">
    <div className="row justify-content-center">
      <div className="col-lg-8 col-md-10">
        <div className="form-container fade-in">
          <div className="form-header">
            <h2>
              <i className="fas fa-edit"></i>
              Create New Post
            </h2>
            <p className="mb-0 mt-2 opacity-90">Share your thoughts with the world</p>
          </div>
          
          <div className="form-body">
            <form method="POST" encType="multipart/form-data" onSubmit={handleSubmit}>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  className="form-control"
                  id="title"
                  name="title"
                  placeholder="Enter your post title"
                  value={formDataState.title}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="title">
                  <i className="fas fa-heading me-2"></i>Post Title
                </label>
              </div>
              
              <div className="form-floating mb-4">
                <textarea
                  className="form-control"
                  id="content"
                  name="content"
                  style={{ height: '150px' }}
                  placeholder="Write your content here..."
                  value={formDataState.content}
                  onChange={handleChange}
                  required
                ></textarea>
                <label htmlFor="content">
                  <i className="fas fa-pen me-2"></i>Content
                </label>
              </div>
              
              <div className="form-floating mb-4">
                <select
                  className="form-select"
                  id="category"
                  name="category"
                  value={formDataState.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a category...</option>
                  {Array.isArray(categories) &&
                    categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                </select>
                <label htmlFor="category">
                  <i className="fas fa-tags me-2"></i>Category
                </label>
              </div>
              
              <div className="file-upload-wrapper mb-4">
                <input
                  type="file"
                  className="file-upload-input"
                  id="image"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  required
                />
                <label htmlFor="image" className="file-upload-label">
                  <i className="fas fa-cloud-upload-alt fa-lg"></i>
                  <span>Click to upload an image</span>
                </label>
                <small className="text-muted d-block mt-2">
                  Supported formats: JPG, PNG, GIF (Max 5MB)
                </small>
              </div>
              
              <div className="button-group">
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-paper-plane me-2"></i>
                  Create Post
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(`/dashboard/${user.id}`)}
                >
                  <i className="fas fa-times me-2"></i>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <style jsx>{`
      .form-container {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
      
      .form-header {
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        border-radius: 20px 20px 0 0;
        padding: 2rem;
        text-align: center;
      }
      
      .form-header h2 {
        margin: 0;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      
      .form-body {
        padding: 2.5rem;
      }
      
      .form-control, .form-select {
        border: 2px solid #e9ecef;
        border-radius: 12px;
        transition: all 0.3s ease;
        font-size: 1rem;
        padding: 0.875rem 1rem;
      }
      
      .form-control:focus, .form-select:focus {
        border-color: #667eea;
        box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        transform: translateY(-2px);
      }
      
      .form-floating > label {
        color: #6c757d;
        font-weight: 500;
      }
      
      .file-upload-wrapper {
        position: relative;
        display: inline-block;
        width: 100%;
      }
      
      .file-upload-input {
        position: absolute;
        opacity: 0;
        width: 100%;
        height: 100%;
        cursor: pointer;
      }
      
      .file-upload-label {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 1rem;
        border: 2px dashed #667eea;
        border-radius: 12px;
        background: #f8f9ff;
        color: #667eea;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        width: 100%;
      }
      
      .file-upload-label:hover {
        background: #667eea;
        color: white;
        transform: translateY(-2px);
      }
      
      .btn-primary {
        background: linear-gradient(45deg, #667eea, #764ba2);
        border: none;
        border-radius: 12px;
        padding: 0.875rem 2rem;
        font-weight: 600;
        font-size: 1rem;
        transition: all 0.3s ease;
      }
      
      .btn-primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
      }
      
      .btn-secondary {
        background: #6c757d;
        border: none;
        border-radius: 12px;
        padding: 0.875rem 2rem;
        font-weight: 600;
        font-size: 1rem;
        transition: all 0.3s ease;
      }
      
      .btn-secondary:hover {
        background: #5a6268;
        transform: translateY(-2px);
      }
      
      .button-group {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 2rem;
      }
      
      .fade-in {
        animation: fadeIn 0.8s ease-in-out;
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @media (max-width: 768px) {
        .form-body {
          padding: 1.5rem;
        }
        
        .button-group {
          flex-direction: column;
        }
        
        .btn-primary, .btn-secondary {
          width: 100%;
        }
      }
    `}</style>
  </div>
);
};

export default CreatePost;
