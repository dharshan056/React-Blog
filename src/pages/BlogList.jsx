import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockBlogs, mockCategories } from '../data/mockData';
import BlogCard from '../components/Blog/BlogCard';
import SearchBar from '../components/Blog/SearchBar';

const BlogList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredBlogs, setFilteredBlogs] = useState(mockBlogs);
  
  // States mapping URL params or local interactive values
  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';

  // Filter computation
  useEffect(() => {
    let result = mockBlogs;

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(blog => blog.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(blog => 
        blog.title.toLowerCase().includes(q) ||
        blog.shortDesc.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q) ||
        blog.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    setFilteredBlogs(result);
  }, [activeCategory, searchQuery]);

  // Actions
  const handleCategoryChange = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
  };

  const handleSearch = (query) => {
    const newParams = new URLSearchParams(searchParams);
    if (!query.trim()) {
      newParams.delete('q');
    } else {
      newParams.set('q', query);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="container py-5 animate-slide-up">
      {/* Page Header */}
      <div className="text-center mb-5">
        <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Explore Articles</span>
        <h1 className="fw-extrabold display-5 text-main">
          The <span className="gradient-text">ByteBound</span> Archive
        </h1>
        <p className="text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '1.05rem' }}>
          Discover tutorials, engineering deep-dives, culinary highlights, and stories to fuel your curiosity.
        </p>
      </div>

      {/* Main Search Component */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <SearchBar onSearchChange={handleSearch} placeholder="Search by title, tag, or category..." />
          {searchQuery && (
            <div className="mt-3 d-flex align-items-center gap-2" style={{ fontSize: '0.9rem' }}>
              <span className="text-muted">Showing results for:</span>
              <span className="badge gradient-bg px-3 py-2 rounded-pill text-white d-flex align-items-center gap-2">
                "{searchQuery}"
                <button 
                  type="button" 
                  className="btn-close btn-close-white p-0" 
                  style={{ fontSize: '0.65rem' }} 
                  onClick={() => handleSearch('')}
                  aria-label="Clear Search"
                ></button>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Layout Filters & Grid */}
      <div className="row g-4">
        
        {/* LEFT COLUMN: Sidebar Category Filter (Desktop View) */}
        <div className="col-lg-3 d-none d-lg-block">
          <div className="card border-0 shadow-sm p-4 rounded-4 sticky-top" style={{ backgroundColor: 'var(--bg-card)', top: '100px' }}>
            <h5 className="fw-bold mb-4 pb-2 border-bottom d-flex align-items-center gap-2 text-main" style={{ borderColor: 'var(--border-color)' }}>
              <i className="bi bi-funnel-fill text-primary"></i> Categories
            </h5>
            <div className="d-flex flex-column">
              {mockCategories.map((cat, idx) => {
                const isActiveCat = activeCategory.toLowerCase() === cat.name.toLowerCase() || 
                                    (activeCategory === 'All' && cat.name === 'All');
                return (
                  <button
                    key={idx}
                    onClick={() => handleCategoryChange(cat.name)}
                    className={`category-item border-0 text-start bg-transparent ${isActiveCat ? 'active' : ''}`}
                  >
                    <span className="d-flex align-items-center gap-2">
                      <i className={`bi ${cat.icon}`}></i> {cat.name}
                    </span>
                    <span className="badge-count">{cat.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Grid content */}
        <div className="col-lg-9">
          
          {/* HORIZONTAL CHIPS & MOBILE DROPDOWN FILTER (Combines standard filter types) */}
          <div className="mb-4 d-lg-none">
            <div className="card border-0 shadow-sm p-3 rounded-4" style={{ backgroundColor: 'var(--bg-card)' }}>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center justify-content-between">
                  <span className="fw-bold text-main" style={{ fontSize: '0.9rem' }}>
                    <i className="bi bi-filter-left fs-5"></i> Filter by Category
                  </span>
                  
                  {/* Category Dropdown filter for mobile screens */}
                  <select 
                    className="form-select border-secondary bg-transparent text-main py-1 px-3 shadow-none w-auto"
                    style={{ fontSize: '0.85rem', borderColor: 'var(--border-color)' }}
                    value={activeCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                  >
                    {mockCategories.map((cat, idx) => (
                      <option key={idx} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                
                {/* Horizontal Chips filter list for tablet */}
                <div className="d-flex gap-2 overflow-x-auto pb-1" style={{ whiteSpace: 'nowrap' }}>
                  {mockCategories.map((cat, idx) => {
                    const isActiveCat = activeCategory.toLowerCase() === cat.name.toLowerCase() || 
                                        (activeCategory === 'All' && cat.name === 'All');
                    return (
                      <button
                        key={idx}
                        onClick={() => handleCategoryChange(cat.name)}
                        className={`btn btn-sm rounded-pill py-1 px-3 border-0 transition ${
                          isActiveCat ? 'btn-premium text-white' : 'bg-light text-dark'
                        }`}
                        style={{ fontSize: '0.82rem', background: isActiveCat ? '' : 'rgba(var(--primary-rgb), 0.06)', color: isActiveCat ? '' : 'var(--primary-color)' }}
                      >
                        <i className={`bi ${cat.icon} me-1`}></i> {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Results count banner */}
          <div className="d-flex align-items-center justify-content-between mb-4">
            <span className="text-muted" style={{ fontSize: '0.92rem' }}>
              Showing <strong>{filteredBlogs.length}</strong> {filteredBlogs.length === 1 ? 'article' : 'articles'}
              {activeCategory !== 'All' && <> in <strong>{activeCategory}</strong></>}
            </span>
            <div style={{ height: '1px', flexGrow: 1, backgroundColor: 'var(--border-color)', margin: '0 20px' }}></div>
          </div>

          {/* Article grid */}
          {filteredBlogs.length > 0 ? (
            <div className="row g-4">
              {filteredBlogs.map(blog => (
                <div key={blog.id} className="col-md-6 animate-slide-up">
                  <BlogCard blog={blog} />
                </div>
              ))}
            </div>
          ) : (
            <div className="card border-0 shadow-sm p-5 text-center rounded-4" style={{ backgroundColor: 'var(--bg-card)' }}>
              <div className="gradient-bg d-inline-flex align-items-center justify-content-center text-white rounded-circle mb-3 mx-auto shadow" style={{ width: '70px', height: '70px' }}>
                <i className="bi bi-search-heart fs-2"></i>
              </div>
              <h3 className="fw-bold mb-2">No articles found</h3>
              <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px', fontSize: '0.95rem' }}>
                We couldn't find anything matching your filters or search keywords. Try adjusting your terms or resetting filters!
              </p>
              <div>
                <button 
                  onClick={() => {
                    setSearchParams({});
                  }} 
                  className="btn btn-premium d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-arrow-counterclockwise"></i> Reset All Filters
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default BlogList;
