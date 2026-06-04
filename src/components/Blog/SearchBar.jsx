import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockBlogs } from '../../data/mockData';

const SearchBar = ({ onSearchChange, placeholder = "Search articles by title, tag, or category..." }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Close suggestions if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute live suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    
    // Filter blogs
    const matchedBlogs = mockBlogs.filter(blog => 
      blog.title.toLowerCase().includes(lowerQuery) ||
      blog.category.toLowerCase().includes(lowerQuery) ||
      blog.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    ).slice(0, 5); // Limit suggestions

    // Gather distinct categories
    const matchedCategories = Array.from(new Set(
      mockBlogs
        .filter(b => b.category.toLowerCase().includes(lowerQuery))
        .map(b => b.category)
    ));

    setSuggestions({
      articles: matchedBlogs,
      categories: matchedCategories
    });
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (onSearchChange) {
      onSearchChange(query);
    } else {
      navigate(`/blog?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSuggestionClick = (type, value) => {
    setQuery('');
    setShowSuggestions(false);
    if (type === 'article') {
      navigate(`/blog/${value.id}`);
    } else if (type === 'category') {
      if (onSearchChange) {
        onSearchChange(value);
      } else {
        navigate(`/blog?category=${encodeURIComponent(value)}`);
      }
    }
  };

  return (
    <div className="position-relative w-100" ref={containerRef} style={{ zIndex: 100 }}>
      <form onSubmit={handleSearchSubmit}>
        <div className="input-group shadow-sm rounded-4 overflow-hidden" style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
          <span className="input-group-text bg-transparent border-0 text-muted ps-4">
            <i className="bi bi-search fs-5"></i>
          </span>
          <input
            type="text"
            className="form-control bg-transparent border-0 py-3 shadow-none text-main"
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
              if (onSearchChange) onSearchChange(e.target.value);
            }}
            onFocus={() => setShowSuggestions(true)}
          />
          {query && (
            <button 
              type="button" 
              className="btn bg-transparent border-0 text-muted pe-3 shadow-none"
              onClick={() => {
                setQuery('');
                if (onSearchChange) onSearchChange('');
              }}
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
          <button type="submit" className="btn-premium px-4 d-flex align-items-center justify-content-center">
            Search
          </button>
        </div>
      </form>

      {/* Live Suggestions Dropdown */}
      {showSuggestions && query.trim().length >= 2 && (
        <div className="position-absolute w-100 mt-2 bg-card shadow-lg border rounded-4 p-3 animate-slide-up" 
             style={{ 
               backgroundColor: 'var(--bg-card)', 
               borderColor: 'var(--border-color)',
               zIndex: 9999
             }}>
          
          {/* Categories Hits */}
          {suggestions.categories && suggestions.categories.length > 0 && (
            <div className="mb-3">
              <span className="text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <i className="bi bi-tag-fill me-1"></i> Filter by Category
              </span>
              <div className="d-flex flex-wrap gap-2">
                {suggestions.categories.map((cat, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSuggestionClick('category', cat)}
                    className="btn btn-sm btn-outline-secondary rounded-pill border-0 d-flex align-items-center gap-1 py-1 px-3 text-start"
                    style={{ fontSize: '0.85rem', background: 'rgba(var(--primary-rgb), 0.05)', color: 'var(--primary-color)' }}
                  >
                    <i className="bi bi-tag"></i> {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Articles Hits */}
          <div>
            <span className="text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <i className="bi bi-file-earmark-text-fill me-1"></i> Articles Found
            </span>
            {suggestions.articles && suggestions.articles.length > 0 ? (
              <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                {suggestions.articles.map((blog) => (
                  <li key={blog.id}>
                    <button
                      type="button"
                      onClick={() => handleSuggestionClick('article', blog)}
                      className="btn w-100 text-start border-0 rounded-3 p-2 d-flex gap-3 hover-lift text-main align-items-center"
                      style={{ fontSize: '0.9rem', backgroundColor: 'transparent' }}
                    >
                      <img 
                        src={blog.image} 
                        alt={blog.title} 
                        style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                      />
                      <div className="text-truncate flex-grow-1">
                        <span className="fw-semibold d-block text-truncate text-main">{blog.title}</span>
                        <span className="text-muted d-block text-truncate" style={{ fontSize: '0.75rem' }}>{blog.shortDesc}</span>
                      </div>
                      <i className="bi bi-arrow-right-short fs-4 text-muted ms-auto"></i>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center text-muted py-2" style={{ fontSize: '0.85rem' }}>
                No direct articles found. Press enter to search everywhere.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
