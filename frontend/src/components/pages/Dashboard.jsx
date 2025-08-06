import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../utils/auth";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const colors = {
    primary: "#2C3E50",    // dark blue-gray
    secondary: "#18BC9C",  // turquoise
    light: "#ECF0F1",      // light gray
    accent: "#E74C3C",     // red
  };

  return (
<>
  <style>
    {`
      body {
        background-color: #ffffff;
        color: #000000;
      }

      .navbar-custom {
        background-color: #87CEEB !important;
        color: #000000;
      }

      .navbar-custom .navbar-brand {
        color: #000000;
        font-weight: 600;
      }

      .navbar-custom .btn {
        color: #000000;
        border-color: #000000;
        background-color: white;
        font-weight: 500;
        transition: all 0.2s ease-in-out;
      }

      .navbar-custom .btn:hover {
        transform: scale(1.05);
        background-color: #e0f7ff;
      }

      .btn-spacing {
        margin-right: 0.75rem;
        margin-bottom: 0.5rem;
      }

      .card {
        background-color: #ffffff;
      }

      .card-header {
        background-color: #87CEEB !important;
        color: #000000;
        font-weight: 600;
        letter-spacing: 0.5px;
      }

      .user-detail-box {
        background-color: #f0f8ff;
        border-radius: 8px;
        padding: 0.75rem 1rem;
        color: #000000;
      }

      .badge {
        font-weight: 500;
      }
    `}
  </style>

  <div className="min-vh-100">
    {/* Navbar */}
    <nav className="navbar navbar-expand-lg navbar-custom shadow-sm">
      <div className="container-fluid px-4">
        <h2 className="navbar-brand mb-0">Dashboard</h2>

        <div style={{ marginLeft: 'auto', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            className="btn btn-sm btn-spacing"
            onClick={() => navigate(`/displaypost/${user.id}`)}
          >
            <i className="fas fa-list me-1"></i> View Posts
          </button>

          {user?.role === "author" && (
            <button
              className="btn btn-sm btn-spacing"
              onClick={() => navigate(`/createpost/${user.id}`)}
            >
              <i className="fas fa-plus me-1"></i> Insert Post
            </button>
          )}

          {user?.role === "admin" && (
            <button
              className="btn btn-sm btn-spacing"
              onClick={() => navigate(`/AddCategory/${user.id}`)}
            >
              <i className="fas fa-tags me-1"></i> Add Category
            </button>
          )}

          <button
            className="btn btn-sm btn-spacing"
            style={{ backgroundColor: "#ff4d4d", color: "#fff", border: "none" }}
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt me-1"></i> Logout
          </button>
        </div>
      </div>
    </nav>

    {/* Profile Content */}
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="card shadow border-0">
            <div className="card-header">
              <h4 className="mb-0">
                <i className="fas fa-user-circle me-2 text-center"></i> User Profile
              </h4>
            </div>
            <div className="card-body p-4">
              <h1 className="display-6 text-center mb-4">Welcome, {user?.username}</h1>
              <div className="row g-4 text-center">
                <div className="col-md-4">
                  <div className="user-detail-box border-start border-dark border-4 ps-3">
                    <small className="text-muted">User ID</small>
                    <p className="mb-0 h5">{user?.id}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="user-detail-box border-start border-dark border-4 ps-3">
                    <small className="text-muted">Email</small>
                    <p className="mb-0 h5">{user?.email}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="user-detail-box border-start border-dark border-4 ps-3">
                    <small className="text-muted">Role</small>
                    <span className={`badge fs-6 ${
                      user?.role === 'admin' ? 'bg-danger text-white' :
                      user?.role === 'author' ? 'bg-warning text-dark' :
                      'bg-secondary'
                    }`}>
                      {user?.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</>

  );
};

export default Dashboard;
