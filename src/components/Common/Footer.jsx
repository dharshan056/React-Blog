import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="border-top py-5 mt-auto" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <Link className="d-flex align-items-center gap-2 mb-3 text-decoration-none" to="/">
              <div className="gradient-bg d-flex align-items-center justify-content-center text-white rounded-3" style={{ width: '34px', height: '34px' }}>
                <i className="bi bi-journal-code fs-5"></i>
              </div>
              <span className="fw-bold fs-4 text-main">
                Byte<span className="gradient-text">Bound</span>
              </span>
            </Link>
            <p className="text-muted mb-4 pe-lg-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              ByteBound is a premium publishing platform dedicated to bringing you top-tier stories, technical tutorials, and industry insights in Tech, Programming, AI, Travel, and Creative Living.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted fs-5 hover-scale transition" aria-label="Twitter"><i className="bi bi-twitter-x text-main"></i></a>
              <a href="#" className="text-muted fs-5 hover-scale transition" aria-label="GitHub"><i className="bi bi-github text-main"></i></a>
              <a href="#" className="text-muted fs-5 hover-scale transition" aria-label="LinkedIn"><i className="bi bi-linkedin text-main"></i></a>
              <a href="#" className="text-muted fs-5 hover-scale transition" aria-label="Instagram"><i className="bi bi-instagram text-main"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 fs-6 text-main uppercase" style={{ letterSpacing: '0.05em' }}>Navigation</h5>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.95rem' }}>
              <li><Link to="/" className="text-muted text-decoration-none hover-link">Home</Link></li>
              <li><Link to="/blog" className="text-muted text-decoration-none hover-link">Articles</Link></li>
              <li><Link to="/about" className="text-muted text-decoration-none hover-link">About Us</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none hover-link">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 fs-6 text-main uppercase" style={{ letterSpacing: '0.05em' }}>Top Categories</h5>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.95rem' }}>
              <li><Link to="/blog?category=Technology" className="text-muted text-decoration-none hover-link">Technology</Link></li>
              <li><Link to="/blog?category=Programming" className="text-muted text-decoration-none hover-link">Programming</Link></li>
              <li><Link to="/blog?category=AI" className="text-muted text-decoration-none hover-link">Artificial Intelligence</Link></li>
              <li><Link to="/blog?category=Lifestyle" className="text-muted text-decoration-none hover-link">Lifestyle</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3 fs-6 text-main uppercase" style={{ letterSpacing: '0.05em' }}>Subscribe to Newsletter</h5>
            <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
              Get our latest articles, guides, and tech breakdowns delivered straight to your inbox weekly.
            </p>
            {subscribed ? (
              <div className="alert alert-success d-flex align-items-center gap-2 border-0 py-2" style={{ borderRadius: '8px', fontSize: '0.9rem' }}>
                <i className="bi bi-patch-check-fill fs-5"></i> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
                <div className="input-group">
                  <span className="input-group-text border-end-0 bg-transparent text-muted" style={{ borderColor: 'var(--border-color)' }}>
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="form-control border-start-0 bg-transparent py-2 shadow-none text-main"
                    style={{ borderColor: 'var(--border-color)' }}
                  />
                  <button type="submit" className="btn-premium d-flex align-items-center">
                    Subscribe
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3" style={{ fontSize: '0.9rem' }}>
          <span className="text-muted">
            © {new Date().getFullYear()} ByteBound. Built with React & Bootstrap. All rights reserved.
          </span>
          <div className="d-flex gap-4">
            <a href="#" className="text-muted text-decoration-none">Privacy Policy</a>
            <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
