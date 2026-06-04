import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockBlogs } from '../data/mockData';
import BlogCard from '../components/Blog/BlogCard';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = mockBlogs.find(b => b.id === parseInt(id));

  // If blog is not found, redirect to archive page or render styled error
  useEffect(() => {
    if (!blog) {
      window.scrollTo(0, 0);
    }
  }, [blog]);

  // Back-to-top on page load / routing
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // States
  const [shareCopied, setShareCopied] = useState(false);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);

  // Load comments from localStorage
  useEffect(() => {
    if (blog) {
      const storedComments = localStorage.getItem(`comments-blog-${blog.id}`);
      if (storedComments) {
        setComments(JSON.parse(storedComments));
      } else {
        // Pre-populate with a couple of nice mock comments for realism
        const defaultComments = [
          {
            id: 1,
            name: "Alex Rivera",
            text: "This is a exceptionally well-written piece. The insights on frontend compilation and architecture are exactly what we are discussing in our engineering sprint. Highly recommended!",
            date: "May 26, 2026",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
          },
          {
            id: 2,
            name: "Diana Prince",
            text: "Really loved the depth of details in the sections. The formatting, code examples, and structured layout make it extremely digestible. Keep up the excellent work!",
            date: "May 27, 2026",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
          }
        ];
        setComments(defaultComments);
        localStorage.setItem(`comments-blog-${blog.id}`, JSON.stringify(defaultComments));
      }
    }
  }, [blog]);

  if (!blog) {
    return (
      <div className="container py-5 text-center my-5 animate-slide-up">
        <div className="gradient-bg d-inline-flex align-items-center justify-content-center text-white rounded-circle mb-3 shadow" style={{ width: '70px', height: '70px' }}>
          <i className="bi bi-exclamation-triangle fs-2"></i>
        </div>
        <h2 className="fw-bold">Article Not Found</h2>
        <p className="text-muted">The article you are searching for does not exist or has been archived.</p>
        <Link to="/blog" className="btn btn-premium mt-3">
          <i className="bi bi-arrow-left"></i> Back to Articles
        </Link>
      </div>
    );
  }

  // Handle share click
  const handleShare = () => {
    const pageUrl = window.location.href;
    navigator.clipboard.writeText(pageUrl).then(() => {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 3000);
    });
  };

  // Handle comment submit
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    // Pick a randomized nice avatar for mock users
    const avatarIds = [1535713875002, 1494790108377, 1570295999247, 1438761681033];
    const chosenId = avatarIds[Math.floor(Math.random() * avatarIds.length)];
    const userAvatar = `https://images.unsplash.com/photo-${chosenId}?w=100`;

    const newComment = {
      id: Date.now(),
      name: commentName,
      text: commentText,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatar: userAvatar
    };

    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`comments-blog-${blog.id}`, JSON.stringify(updatedComments));

    // Reset inputs
    setCommentName('');
    setCommentText('');
  };

  // Handle comment deletion
  const handleDeleteComment = (commentId) => {
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);
    localStorage.setItem(`comments-blog-${blog.id}`, JSON.stringify(updatedComments));
  };

  // Related posts (same category, excluding current post)
  const relatedPosts = mockBlogs
    .filter(b => b.category === blog.category && b.id !== blog.id)
    .slice(0, 3);

  // If no related posts in same category, just take other recent posts
  const displayRelated = relatedPosts.length > 0 
    ? relatedPosts 
    : mockBlogs.filter(b => b.id !== blog.id).slice(0, 3);

  return (
    <div className="container py-5 animate-slide-up">
      {/* 1. Header back button & Category navigation */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <Link to="/blog" className="text-decoration-none fw-medium text-muted d-flex align-items-center gap-2 hover-link">
          <i className="bi bi-arrow-left"></i> Back to Archive
        </Link>
        <span className="badge gradient-bg px-3 py-2 text-uppercase fw-bold text-white shadow-sm" style={{ fontSize: '0.75rem' }}>
          {blog.category}
        </span>
      </div>

      {/* 2. Blog Title & Hero Layout */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-extrabold mb-4 font-serif text-main" style={{ lineHeight: '1.2', fontSize: 'calc(1.8rem + 2vw)' }}>
          {blog.title}
        </h1>

        <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 text-muted border-top border-bottom py-3" style={{ borderColor: 'var(--border-color)', fontSize: '0.92rem' }}>
          <div className="d-flex align-items-center gap-2">
            <img 
              src={blog.author.avatar} 
              alt={blog.author.name} 
              className="rounded-circle shadow-sm"
              style={{ width: '42px', height: '42px', objectFit: 'cover' }}
            />
            <div className="text-start">
              <span className="fw-bold text-main d-block lh-sm">{blog.author.name}</span>
              <span className="text-muted d-block" style={{ fontSize: '0.75rem' }}>{blog.author.role}</span>
            </div>
          </div>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }} className="d-none d-md-block"></div>

          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-calendar3 text-primary"></i>
            <span>Published on <strong>{blog.date}</strong></span>
          </div>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }} className="d-none d-md-block"></div>

          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-clock text-primary"></i>
            <span>{blog.readTime}</span>
          </div>
        </div>
      </div>

      {/* 3. Hero Cover Image */}
      <div className="image-zoom-container rounded-4 mb-5 shadow" style={{ maxHeight: '550px' }}>
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-100 h-100 image-zoom" 
          style={{ objectFit: 'cover', maxHeight: '550px' }}
        />
      </div>

      {/* 4. Article content body */}
      <div className="row g-5">
        <div className="col-lg-8">
          
          {/* Main content body */}
          <article 
            className="article-content text-muted mb-5 font-serif" 
            style={{ fontSize: '1.18rem', lineHeight: '1.8' }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Social Share & Tags Row */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-4 py-4 border-top border-bottom mb-5" style={{ borderColor: 'var(--border-color)' }}>
            <div className="d-flex flex-wrap gap-2">
              {blog.tags.map((tag, idx) => (
                <span key={idx} className="blog-tag">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted fw-semibold" style={{ fontSize: '0.9rem' }}>Share Article:</span>
              <button 
                onClick={handleShare} 
                className={`btn btn-sm ${shareCopied ? 'btn-success' : 'btn-outline-primary'} d-flex align-items-center gap-2 py-2 px-3 shadow-none transition`}
                style={{ borderRadius: '8px', fontSize: '0.85rem' }}
              >
                {shareCopied ? (
                  <>
                    <i className="bi bi-check2-circle fs-5"></i> Link Copied!
                  </>
                ) : (
                  <>
                    <i className="bi bi-link-45deg fs-5"></i> Copy Link
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Author Bio Card */}
          <div className="card border-0 shadow-sm p-4 p-md-5 rounded-4 mb-5" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="row g-4 align-items-center">
              <div className="col-md-3 text-center text-md-start">
                <img 
                  src={blog.author.avatar} 
                  alt={blog.author.name} 
                  className="rounded-circle shadow-lg border border-3 border-light"
                  style={{ width: '110px', height: '110px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-md-9">
                <span className="text-uppercase fw-bold text-primary mb-1 d-block" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>About the Author</span>
                <h4 className="fw-bold mb-2 text-main">{blog.author.name}</h4>
                <p className="text-muted mb-3" style={{ fontSize: '0.95rem' }}>{blog.author.bio}</p>
                <span className="badge bg-light text-secondary py-1 px-3" style={{ fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                  {blog.author.role}
                </span>
              </div>
            </div>
          </div>

          {/* 5. Interactive Comment section */}
          <div className="mb-5">
            <h3 className="fw-bold mb-4 d-flex align-items-center gap-2 text-main">
              <i className="bi bi-chat-left-dots text-primary"></i> Comments ({comments.length})
            </h3>

            {/* Comment creation form */}
            <div className="card border-0 shadow-sm p-4 rounded-4 mb-4" style={{ backgroundColor: 'var(--bg-card)' }}>
              <h5 className="fw-bold mb-3 text-main">Leave a Response</h5>
              <form onSubmit={handleCommentSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="e.g., Jane Doe" 
                      className="form-control bg-transparent py-2 shadow-none text-main"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Comment</label>
                  <textarea 
                    rows="4" 
                    required
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Join the discussion, write your thoughts..." 
                    className="form-control bg-transparent py-2 shadow-none text-main"
                    style={{ borderColor: 'var(--border-color)' }}
                  />
                </div>
                <button type="submit" className="btn-premium d-flex align-items-center gap-2 shadow">
                  Post Comment <i className="bi bi-chat-heart"></i>
                </button>
              </form>
            </div>

            {/* Comments list */}
            {comments.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {comments.map((comment) => (
                  <div 
                    key={comment.id} 
                    className="card border-0 shadow-sm p-4 rounded-4 animate-slide-up"
                    style={{ backgroundColor: 'var(--bg-card)' }}
                  >
                    <div className="d-flex align-items-start gap-3">
                      <img 
                        src={comment.avatar} 
                        alt={comment.name} 
                        className="rounded-circle shadow-sm"
                        style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <h6 className="fw-bold mb-0 text-main">{comment.name}</h6>
                          <span className="text-muted" style={{ fontSize: '0.78rem' }}>{comment.date}</span>
                        </div>
                        <p className="text-muted mb-0" style={{ fontSize: '0.94rem', lineHeight: '1.6' }}>
                          {comment.text}
                        </p>
                      </div>
                      
                      {/* Delete action (functional CRUD) */}
                      <button 
                        type="button"
                        onClick={() => handleDeleteComment(comment.id)}
                        className="btn bg-transparent border-0 text-muted p-0 shadow-none ms-auto hover-scale"
                        title="Delete Comment"
                        aria-label="Delete Comment"
                      >
                        <i className="bi bi-trash-fill text-danger opacity-75"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card border-0 shadow-sm p-4 text-center rounded-4" style={{ backgroundColor: 'var(--bg-card)' }}>
                <span className="text-muted fs-5">No comments yet. Be the first to start the discussion!</span>
              </div>
            )}
          </div>

        </div>

        {/* RELATED ARTICLES SIDEBAR */}
        <div className="col-lg-4">
          <div className="sticky-top" style={{ top: '100px', zIndex: 1 }}>
            <h5 className="fw-bold mb-4 pb-2 border-bottom d-flex align-items-center gap-2 text-main" style={{ borderColor: 'var(--border-color)' }}>
              <i className="bi bi-journal-plus text-primary"></i> Related Articles
            </h5>
            <div className="d-flex flex-column gap-4">
              {displayRelated.map((relatedBlog) => (
                <article key={relatedBlog.id} className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
                  <div className="image-zoom-container" style={{ height: '140px' }}>
                    <img 
                      src={relatedBlog.image} 
                      alt={relatedBlog.title} 
                      className="image-zoom w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="card-body p-3">
                    <span className="text-muted fw-semibold text-uppercase d-block mb-1" style={{ fontSize: '0.7rem' }}>
                      {relatedBlog.category}
                    </span>
                    <h6 className="fw-bold mb-2">
                      <Link to={`/blog/${relatedBlog.id}`} className="text-decoration-none text-main hover-link text-truncate d-block">
                        {relatedBlog.title}
                      </Link>
                    </h6>
                    <div className="d-flex align-items-center justify-content-between text-muted" style={{ fontSize: '0.75rem' }}>
                      <span>{relatedBlog.date}</span>
                      <Link to={`/blog/${relatedBlog.id}`} className="fw-semibold text-decoration-none text-primary hover-link">
                        Read →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
