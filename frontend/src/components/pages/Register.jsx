import React, { useState } from 'react';
import { authAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: ''
  });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Convert object to FormData
    const form = new FormData();
    for (let key in formData) {
      form.append(key, formData[key]);
    }

    console.log("Sending:", formData);

    const res = await authAPI.register(form); // Send FormData
    console.log("Response:", res.data);

    if (res.data.success) {
      setMsg('Registration successful!');
      setTimeout(() => navigate('/login', { state: { message: 'Please login' } }), 1500);
    } else {
      setMsg(res.data.message || 'Registration failed');
    }
  } catch (err) {
    console.error('Server error:', err);
    setMsg('Server error. Make sure backend is running and returning valid JSON.');
  }
};

  

  return (
 <div className="bg-info  d-flex align-items-center justify-content-center position-relative" style={{
  background: 'linear-gradient(135deg, #667eea, #764ba2)'
}}>
  {/* Floating circles */}
  <div className="position-absolute rounded-circle" style={{
    top: '15%',
    left: '10%',
    width: '180px',
    height: '180px',
    background: 'rgba(255, 255, 255, 0.1)',
    animation: 'float 8s ease-in-out infinite'
  }} />
  <div className="position-absolute rounded-circle" style={{
    top: '70%',
    right: '5%',
    width: '120px',
    height: '120px',
    background: 'rgba(255, 255, 255, 0.08)',
    animation: 'float 6s ease-in-out infinite reverse'
  }} />

  <style jsx>{`
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(180deg); }
    }
    .form-control:focus {
      border-color: #0dcaf0;
      box-shadow: 0 0 10px rgba(13, 202, 240, 0.3);
    }
  `}</style>

  <div className="container">
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card p-4 rounded-4 shadow-lg" style={{background: 'rgba(255,255,255,0.9)', borderRadius: '25px'}}>
          <h2 className="fw-bold mb-4 text-center" style={{
            background: 'linear-gradient(45deg, #0dcaf0, #20c997)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
                required
                className="form-control form-control-lg rounded-pill"
                style={{background: 'rgba(13,202,240,0.05)', border: 'none', paddingLeft: '20px'}}
              />
            </div>
            <br/>
            <div className="mb-3">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="form-control form-control-lg rounded-pill"
                style={{background: 'rgba(13,202,240,0.05)', border: 'none', paddingLeft: '20px'}}
              />
            </div>
            <br/>
            <div className="mb-3">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="form-control form-control-lg rounded-pill"
                style={{background: 'rgba(13,202,240,0.05)', border: 'none', paddingLeft: '20px'}}
              />
            </div>
            <br/>
            <div className="mb-4">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="form-select form-select-lg rounded-pill"
                style={{background: 'rgba(13,202,240,0.05)', border: 'none'}}
              >
                <option value="">Select Role</option>
                <option value="user">Suscriber</option>
                <option value="author">Author</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <br/>
            <button
              type="submit"
              className="btn btn-lg btn-gradient w-100 rounded-pill text-white fw-bold"
              style={{
                background: 'linear-gradient(45deg, #00b894, #00cec9)',
                boxShadow: '0 8px 20px rgba(0, 184, 148, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Create My Account
            </button>
          </form>

          <div className="text-center mt-3">
            <p className="mb-0 text-muted">
              Already have an account? <a href="/login" className="fw-semibold text-info">Sign In</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  );
};

export default Register;
