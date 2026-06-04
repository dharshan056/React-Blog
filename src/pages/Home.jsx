import React from 'react';
import { Link } from 'react-router-dom';
import { mockBlogs } from '../data/mockData';
import BlogCard from '../components/Blog/BlogCard';
import SearchBar from '../components/Blog/SearchBar';
import Newsletter from '../components/Shared/Newsletter';

const Home = () => {
  // Extract sections
  const featuredPost = mockBlogs.find(blog => blog.featured) || mockBlogs[0];
  const trendingPosts = mockBlogs.filter(blog => blog.trending).slice(0, 3);
  const recentPosts = mockBlogs.filter(blog => !blog.featured).slice(0, 3);

  return (
    <div className="animate-slide-up">
      {/* 1. Hero Section with Background image & Search */}
      <section 
        className="position-relative d-flex align-items-center justify-content-center text-white text-center py-5 shadow-sm"
        style={{ 
          minHeight: '480px',
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.65), rgba(9, 13, 22, 0.95)), url("/hero-bg.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container py-4 position-relative" style={{ zIndex: 2 }}>
          <span 
            className="badge rounded-pill px-3 py-2 mb-3 text-uppercase fw-bold text-white shadow-sm border border-secondary"
            style={{ 
              background: 'rgba(255, 255, 255, 0.1)', 
              backdropFilter: 'blur(8px)',
              letterSpacing: '0.08em',
              fontSize: '0.75rem'
            }}
          >
            🚀 Explore the digital frontier
          </span>
          <h1 className="display-4 fw-extrabold mb-3 text-white tracking-tight" style={{ fontSize: 'calc(1.8rem + 2vw)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            Insights for the <span className="gradient-text fw-black">Modern Creator</span>
          </h1>
          <p className="lead mx-auto mb-4 text-white-50" style={{ maxWidth: '650px', fontSize: '1.15rem' }}>
            Delve into advanced frontend engineering, autonomous artificial intelligence agents, design aesthetics, and culinary adventures.
          </p>
          <div className="mx-auto" style={{ maxWidth: '680px' }}>
            <SearchBar placeholder="Type search term to search tech, travel, lifestyle..." />
          </div>
        </div>
      </section>

      {/* 2. Featured Article Section */}
      {featuredPost && (
        <section className="py-5">
          <div className="container">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div>
                <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Editor's Pick</span>
                <h2 className="fw-bold mb-0">Featured Article</h2>
              </div>
              <div className="d-none d-sm-block">
                <div style={{ height: '3px', width: '60px', background: 'var(--primary-color)' }}></div>
              </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
              <div className="row g-0">
                <div className="col-lg-7 image-zoom-container" style={{ minHeight: '350px' }}>
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="image-zoom w-100 h-100" 
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="position-absolute top-3 start-3">
                    <span className="badge gradient-bg text-white px-3 py-2 text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                      {featuredPost.category}
                    </span>
                  </div>
                </div>
                <div className="col-lg-5 p-4 p-md-5 d-flex flex-column justify-content-center">
                  <div className="d-flex align-items-center gap-3 text-muted mb-3" style={{ fontSize: '0.8rem' }}>
                    <span className="d-flex align-items-center gap-1"><i className="bi bi-calendar3"></i> {featuredPost.date}</span>
                    <span className="d-flex align-items-center gap-1"><i className="bi bi-clock"></i> {featuredPost.readTime}</span>
                  </div>
                  <h3 className="fw-bold fs-2 mb-3">
                    <Link to={`/blog/${featuredPost.id}`} className="text-decoration-none text-main hover-link">
                      {featuredPost.title}
                    </Link>
                  </h3>
                  <p className="text-muted mb-4" style={{ fontSize: '0.98rem', lineHeight: '1.6' }}>
                    {featuredPost.shortDesc}
                  </p>
                  
                  <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="d-flex align-items-center gap-2">
                      <img 
                        src={featuredPost.author.avatar} 
                        alt={featuredPost.author.name} 
                        className="rounded-circle shadow-sm"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                      <div>
                        <span className="fw-bold text-main d-block" style={{ fontSize: '0.88rem' }}>{featuredPost.author.name}</span>
                        <span className="text-muted d-block" style={{ fontSize: '0.75rem' }}>{featuredPost.author.role}</span>
                      </div>
                    </div>
                    <Link to={`/blog/${featuredPost.id}`} className="btn-premium d-flex align-items-center gap-2 py-2 px-4 shadow">
                      Read Article <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Trending & Recents Split */}
      <section className="py-5" style={{ backgroundColor: 'rgba(var(--primary-rgb), 0.01)' }}>
        <div className="container">
          <div className="row gy-5">
            {/* Left side: Trending posts */}
            <div className="col-lg-4">
              <div className="mb-4">
                <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>High Engagement</span>
                <h2 className="fw-bold">Trending Stories</h2>
              </div>
              <div className="d-flex flex-column gap-4">
                {trendingPosts.map((blog, index) => (
                  <div key={blog.id} className="d-flex gap-3 align-items-start border-bottom pb-4" style={{ borderColor: 'var(--border-color)' }}>
                    <span 
                      className="display-4 fw-bold gradient-text opacity-50 lh-1" 
                      style={{ minWidth: '55px', fontFamily: 'Outfit' }}
                    >
                      0{index + 1}
                    </span>
                    <div className="flex-grow-1">
                      <span className="text-muted fw-semibold d-block mb-1" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>
                        {blog.category}
                      </span>
                      <h4 className="fw-bold fs-6 mb-2">
                        <Link to={`/blog/${blog.id}`} className="text-decoration-none text-main hover-link">
                          {blog.title}
                        </Link>
                      </h4>
                      <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.75rem' }}>
                        <span className="text-main fw-medium">{blog.author.name}</span>
                        <span className="text-muted">•</span>
                        <span className="text-muted">{blog.readTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Recent posts */}
            <div className="col-lg-8">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Freshly Published</span>
                  <h2 className="fw-bold">Recent Articles</h2>
                </div>
                <Link to="/blog" className="btn btn-sm btn-premium-outline">
                  View All <i className="bi bi-chevron-right"></i>
                </Link>
              </div>

              <div className="row g-4">
                {recentPosts.map(blog => (
                  <div key={blog.id} className="col-md-6">
                    <BlogCard blog={blog} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Newsletter Subscription Banner */}
      <Newsletter />
    </div>
  );
};

export default Home;
