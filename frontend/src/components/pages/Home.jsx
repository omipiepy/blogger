import React from "react";

function Home() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      paddingTop: '80px',
      paddingBottom: '80px'
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-11">
            {/* Hero Section */}
            <div className="text-center mb-5">
              <div className="mb-4">
                <div className="d-inline-block p-3 rounded-circle" style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)'
                }}>
                  <i className="bi bi-journal-bookmark display-4 text-white"></i>
                </div>
              </div>
              <h1 className="display-3 fw-bold text-white mb-3" style={{
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}>
                Welcome to the Blog!
              </h1>
              <p className="lead text-white mb-5" style={{
                fontSize: '1.3rem',
                opacity: '0.9'
              }}>
                Discover amazing stories, insights, and connect with our vibrant community of writers and readers
              </p>
            </div>
            
            {/* Main Navigation Card */}
            <div className="card border-0 shadow-lg mb-5" style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px'
            }}>
              <div className="card-body p-5">
                <h3 className="text-center mb-4" style={{color: '#4a5568'}}>Get Started</h3>
                <div className="row g-4">
                  <div className="col-lg-4 col-md-6">
                    <a href="/displaypost/0" className="btn w-100 py-3 border-0 shadow-sm" style={{
                      background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
                      color: 'white',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }} onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 10px 25px rgba(255, 107, 107, 0.3)';
                    }} onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="bi bi-journal-text me-2"></i>
                      View Posts
                    </a>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <a href="/login" className="btn w-100 py-3 border-0 shadow-sm" style={{
                      background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
                      color: 'white',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }} onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 10px 25px rgba(0, 210, 255, 0.3)';
                    }} onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Login
                    </a>
                  </div>
                  <div className="col-lg-4 col-md-12">
                    <a href="/register" className="btn w-100 py-3 border-0 shadow-sm" style={{
                      background: 'linear-gradient(45deg, #11998e, #38ef7d)',
                      color: 'white',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }} onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 10px 25px rgba(17, 153, 142, 0.3)';
                    }} onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="bi bi-person-plus me-2"></i>
                      Register
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Feature Cards */}
            <div className="row g-4">
              <div className="col-lg-4 col-md-6">
                <div className="card border-0 h-100 shadow-lg" style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '20px',
                  transition: 'transform 0.3s ease'
                }} onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }} onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="mb-4">
                      <div className="d-inline-block p-3 rounded-circle" style={{
                        background: 'linear-gradient(45deg, #ff9a9e, #fecfef)',
                        boxShadow: '0 8px 25px rgba(255, 154, 158, 0.3)'
                      }}>
                        <i className="bi bi-book display-5 text-white"></i>
                      </div>
                    </div>
                    <h5 className="card-title fw-bold" style={{color: '#2d3748'}}>Read Stories</h5>
                    <p className="card-text" style={{color: '#718096', lineHeight: '1.6'}}>
                      Explore our curated collection of engaging blog posts and thought-provoking articles
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-6">
                <div className="card border-0 h-100 shadow-lg" style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '20px',
                  transition: 'transform 0.3s ease'
                }} onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }} onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="mb-4">
                      <div className="d-inline-block p-3 rounded-circle" style={{
                        background: 'linear-gradient(45deg, #a8edea, #fed6e3)',
                        boxShadow: '0 8px 25px rgba(168, 237, 234, 0.3)'
                      }}>
                        <i className="bi bi-people display-5 text-white"></i>
                      </div>
                    </div>
                    <h5 className="card-title fw-bold" style={{color: '#2d3748'}}>Join Community</h5>
                    <p className="card-text" style={{color: '#718096', lineHeight: '1.6'}}>
                      Connect with passionate writers and readers from around the world
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4 col-md-12">
                <div className="card border-0 h-100 shadow-lg" style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '20px',
                  transition: 'transform 0.3s ease'
                }} onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }} onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <div className="card-body text-center p-4">
                    <div className="mb-4">
                      <div className="d-inline-block p-3 rounded-circle" style={{
                        background: 'linear-gradient(45deg, #ffecd2, #fcb69f)',
                        boxShadow: '0 8px 25px rgba(255, 236, 210, 0.3)'
                      }}>
                        <i className="bi bi-pencil-square display-5 text-white"></i>
                      </div>
                    </div>
                    <h5 className="card-title fw-bold" style={{color: '#2d3748'}}>Share Ideas</h5>
                    <p className="card-text" style={{color: '#718096', lineHeight: '1.6'}}>
                      Express your creativity and share your unique perspective with the world
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer Section */}
            <div className="text-center mt-5 pt-4">
              <div className="d-inline-flex align-items-center px-4 py-2 rounded-pill" style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                <i className="bi bi-heart-fill text-danger me-2"></i>
                <span className="text-white fw-medium">Made with passion for great content</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;