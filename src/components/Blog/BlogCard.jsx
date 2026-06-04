import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <article className="card border-0 h-100 shadow-sm hover-lift overflow-hidden position-relative rounded-4" style={{ backgroundColor: 'var(--bg-card)' }}>
      {/* Category Pill Overlay */}
      <span 
        className="position-absolute top-3 start-3 badge border-0 shadow" 
        style={{ 
          zIndex: 10, 
          backgroundColor: 'var(--bg-card)', 
          color: 'var(--primary-color)',
          fontWeight: '700',
          fontSize: '0.75rem',
          padding: '6px 12px',
          borderRadius: '20px',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          border: '1px solid rgba(var(--primary-rgb), 0.1)'
        }}
      >
        {blog.category}
      </span>

      {/* Image Thumbnail Container with Zoom Zoom animation */}
      <div className="image-zoom-container" style={{ height: '220px' }}>
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="image-zoom" 
          loading="lazy"
        />
      </div>

      {/* Card Content Body */}
      <div className="card-body p-4 d-flex flex-column">
        {/* Date and Reading Time row */}
        <div className="d-flex align-items-center gap-3 text-muted mb-3" style={{ fontSize: '0.82rem', fontWeight: '500' }}>
          <span className="d-flex align-items-center gap-1">
            <i className="bi bi-calendar3"></i> {blog.date}
          </span>
          <span className="d-flex align-items-center gap-1">
            <i className="bi bi-clock"></i> {blog.readTime}
          </span>
        </div>

        {/* Blog Title */}
        <h4 className="card-title fw-bold mb-3 fs-5" style={{ lineHeight: '1.4' }}>
          <Link to={`/blog/${blog.id}`} className="text-decoration-none text-main hover-link">
            {blog.title}
          </Link>
        </h4>

        {/* Short Description */}
        <p className="card-text text-muted mb-4 flex-grow-1" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
          {blog.shortDesc}
        </p>

        {/* Tags badges row */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {blog.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="blog-tag">
              #{tag}
            </span>
          ))}
        </div>

        <hr className="mt-auto mb-3" style={{ borderColor: 'var(--border-color)' }} />

        {/* Author metadata block */}
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <img 
              src={blog.author.avatar} 
              alt={blog.author.name} 
              className="rounded-circle shadow-sm"
              style={{ width: '36px', height: '36px', objectFit: 'cover' }}
            />
            <div>
              <span className="fw-semibold text-main d-block" style={{ fontSize: '0.85rem' }}>{blog.author.name}</span>
              <span className="text-muted d-block" style={{ fontSize: '0.72rem' }}>{blog.author.role.split(' ')[0]}</span>
            </div>
          </div>
          <Link to={`/blog/${blog.id}`} className="btn btn-sm btn-premium-outline d-flex align-items-center gap-1 py-1 px-3">
            Read <i className="bi bi-arrow-right fs-6"></i>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
