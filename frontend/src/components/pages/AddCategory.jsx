import React, { useEffect, useState } from 'react';
import { getCurrentUser } from '../utils/auth';
import {useNavigate} from 'react-router-dom';

const AddCategory = () => {
    const [category, setCategory] = useState('');
    const [message, setMessage] = useState('');
  const user = getCurrentUser();

  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  })

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch('http://localhost/blog-post/addcategory.php', {
            method: 'POST',
            body: JSON.stringify({ category }),
        });

        const data = await res.json();
        if (data.success) {
            setMessage('Category added successfully');
            setCategory('');
        } else {
            setMessage(`Error: ${data.error}`);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center" 
     style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
          
          {/* Card Header */}
          <div className="card-header bg-primary text-white text-center py-4 border-0">
            <div className="mb-2">
              <i className="fas fa-tags fa-2x"></i>
            </div>
            <h2 className="mb-0 fw-bold">Add New Category</h2>
            <p className="mb-0 opacity-75">Create a new blog category</p>
          </div>
          
          {/* Card Body */}
          <div className="card-body p-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <div className="form-floating">
                  <input
                    type="text"
                    className="form-control form-control-lg rounded-3"
                    id="categoryName"
                    placeholder="Enter category name"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    style={{ 
                      border: '2px solid #e9ecef',
                      transition: 'all 0.3s ease'
                    }}
                  />
                  <label htmlFor="categoryName" className="text-muted">
                    <i className="fas fa-tag me-2"></i>Category Name
                  </label>
                </div>
              </div>
              
              {/* Message Display */}
              {message && (
                <div className={`alert ${
                  message.includes('successfully') ? 'alert-success' : 'alert-info'
                } alert-dismissible rounded-3 mb-4`}>
                  <i className={`fas ${
                    message.includes('successfully') ? 'fa-check-circle' : 'fa-info-circle'
                  } me-2`}></i>
                  {message}
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="d-grid gap-3">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg rounded-pill py-3"
                  style={{ 
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    border: 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-plus me-2"></i>
                  Add Category
                </button>
                
                <button 
                  type="button"
                  className="btn btn-outline-secondary btn-lg rounded-pill py-3"
                  onClick={() => navigate(`/dashboard/${user.id}`)}
                  style={{ transition: 'all 0.3s ease' }}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Back to Dashboard
                </button>
              </div>
            </form>
          </div>
          
        </div>
        
        {/* Additional Info Card */}
        <div className="text-center mt-4">
          <div className="bg-white bg-opacity-90 rounded-4 p-3 shadow-sm">
            <small className="text-muted">
              <i className="fas fa-lightbulb me-1"></i>
              Categories help organize your blog posts for better navigation
            </small>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <style jsx>{`
    .form-control:focus {
      border-color: #667eea !important;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important;
      transform: translateY(-2px);
    }
    
    .btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    }
    
    .btn-primary:hover {
      background: linear-gradient(45deg, #5a67d8, #6b46c1) !important;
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
    
    .alert {
      animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `}</style>
</div>);
};

export default AddCategory;
