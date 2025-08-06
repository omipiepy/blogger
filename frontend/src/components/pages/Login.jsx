import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("email", formData.email);
    payload.append("password", formData.password);

    try {
      const res = await fetch("http://localhost/blog-post/login.php", {
        method: "POST",
        body: payload,
      });

      // Check for HTTP errors explicitly
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      if (data.success) {
        // Save user info using loginUser
        loginUser({
          id: data.user_id,
          username: data.username,
          email: data.email,
          role: data.role,
        });

        setSuccess(data.message || "Login successful");
        setError("");
        
        
        // Redirect to dashboard with user id in URL
        navigate(`/dashboard/${data.user_id}`);
      } else {
        setError(data.message || "Invalid email or password");
        setSuccess("");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Server error. Please try again later.");
      setSuccess("");
    }
  };

  return (
<div className="bg-primary min-vh-100 d-flex align-items-center justify-content-center position-relative" style={{
  background: 'linear-gradient(135deg, #667eea, #764ba2)',
  overflow: 'hidden'
}}>
  {/* Floating Circles */}
  <div className="position-absolute rounded-circle bg-white opacity-10" style={{ top: '20%', left: '15%', width: '100px', height: '100px', animation: 'float 7s ease-in-out infinite' }}></div>
  <div className="position-absolute rounded-circle bg-white opacity-10" style={{ top: '65%', right: '10%', width: '150px', height: '150px', animation: 'float 9s ease-in-out infinite reverse' }}></div>

  <style jsx>{`
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
    .card-hover:hover {
      transform: translateY(-5px);
      box-shadow: 0 25px 50px rgba(0,0,0,0.15);
    }
    .form-control:focus {
      border-color: #667eea;
      box-shadow: 0 0 15px rgba(102, 126, 234, 0.3);
    }
  `}</style>

  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-5 col-md-8">
        <form onSubmit={handleSubmit} className="animate-slide-up">
          <div className="card shadow-lg border-0 card-hover rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <i className="bi bi-person-circle display-4 text-primary"></i>
                <h3 className="mt-3 fw-bold text-gradient">Welcome Back</h3>
                <p className="text-muted">Sign in to your account</p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold text-dark">Email</label>
                <input type="email" className="form-control form-control-lg rounded-pill" placeholder="Enter email" name="email" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Password</label>
                <input type="password" className="form-control form-control-lg rounded-pill" placeholder="Enter password" name="password" value={formData.password} onChange={handleChange} required />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label small text-muted" htmlFor="rememberMe">Remember me</label>
                </div>
                <a href="#" className="small text-gradient fw-semibold text-decoration-none">Forgot Password?</a>
              </div>

              <button type="submit" className="btn btn-lg w-100 btn-primary rounded-pill fw-bold shadow">Sign In</button>

              <div className="text-center my-4">
                <span className="text-muted small">OR</span>
              </div>

              <div className="d-flex gap-2">
                <button type="button" className="btn btn-outline-secondary w-50 rounded-pill">
                  <i className="bi bi-google text-danger me-1"></i> Google
                </button>
                <button type="button" className="btn btn-outline-secondary w-50 rounded-pill">
                  <i className="bi bi-facebook text-primary me-1"></i> Facebook
                </button>
              </div>

              <div className="text-center mt-4">
                <p className="small text-muted mb-0">
                  Don’t have an account? 
                  <a href="/register" className="fw-semibold text-gradient ms-1 text-decoration-none">Create one</a>
                </p>
              </div>

              {success && <div className="alert alert-success mt-3">{success}</div>}
              {error && <div className="alert alert-danger mt-3">{error}</div>}
            </div>
          </div>
        </form>

        {/* Feature Cards */}
        <div className="d-flex justify-content-between mt-4 gap-2">
          {[
            { icon: 'bi-lightning-charge-fill', color: 'text-warning', label: 'Fast Login' },
            { icon: 'bi-shield-check', color: 'text-success', label: 'Secure' },
            { icon: 'bi-globe', color: 'text-primary', label: 'Global Access' }
          ].map((item, idx) => (
            <div key={idx} className="card text-center border-0 shadow-sm flex-fill rounded-4 card-hover">
              <div className="card-body py-3">
                <i className={`bi ${item.icon} fs-4 ${item.color}`}></i>
                <p className="small text-muted mt-2 mb-0">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>


  );
}

export default Login;
