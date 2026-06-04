import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top glass-effect py-3 shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="gradient-bg d-flex align-items-center justify-content-center text-white rounded-3" style={{ width: '38px', height: '38px' }}>
            <i className="bi bi-journal-code fs-4"></i>
          </div>
          <span className="fw-bold fs-4 tracking-tight">
            Byte<span className="gradient-text">Bound</span>
          </span>
        </Link>

        <button 
          className="navbar-toggler border-0 shadow-none" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent" 
          aria-controls="navbarContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 gap-lg-3 mt-2 mt-lg-0">
            <li className="nav-item">
              <Link className={`nav-link fw-medium px-3 py-2 rounded-2 ${isActive('/')}`} to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-medium px-3 py-2 rounded-2 ${isActive('/blog')}`} to="/blog">
                Articles
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-medium px-3 py-2 rounded-2 ${isActive('/about')}`} to="/about">
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-medium px-3 py-2 rounded-2 ${isActive('/contact')}`} to="/contact">
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <button 
              className="theme-toggle-btn shadow-sm"
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
              title="Toggle Dark/Light Mode"
            >
              {theme === 'light' ? (
                <i className="bi bi-moon-stars-fill text-dark fs-5"></i>
              ) : (
                <i className="bi bi-sun-fill text-warning fs-5"></i>
              )}
            </button>
            <Link to="/blog" className="btn-premium d-none d-md-flex align-items-center gap-2">
              <i className="bi bi-rocket-takeoff-fill"></i> Explore
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
