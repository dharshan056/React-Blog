import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './components/Common/ThemeContext';
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogDetails from './pages/BlogDetails';
import About from './pages/About';
import Contact from './pages/Contact';

// Styled Custom 404 Page Component
const NotFound = () => (
  <div className="container py-5 text-center my-5 animate-slide-up">
    <div className="gradient-bg d-inline-flex align-items-center justify-content-center text-white rounded-circle mb-3 shadow" style={{ width: '80px', height: '80px' }}>
      <i className="bi bi-compass-fill fs-1"></i>
    </div>
    <h1 className="fw-extrabold display-4 mb-2 text-main">404 - Lost in Space</h1>
    <p className="text-muted mx-auto mb-4" style={{ maxWidth: '450px' }}>
      The article or path you are trying to reach has sailed beyond the digital boundaries. Let's redirect you home!
    </p>
    <Link to="/" className="btn-premium d-inline-flex align-items-center gap-2">
      <i className="bi bi-house-door"></i> Back to Homepage
    </Link>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-main)' }}>
          {/* Global Header */}
          <Navbar />

          {/* Main Routing Container */}
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:id" element={<BlogDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
