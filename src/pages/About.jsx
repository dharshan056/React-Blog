import React from 'react';
import Newsletter from '../components/Shared/Newsletter';

const About = () => {
  const team = [
    {
      name: "Sophia Carter",
      role: "Lead Frontend Architect & Editor",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
      bio: "Sophia has over a decade of experience designing modular systems and writes our highly technical deep dives on Next-Gen web trends."
    },
    {
      name: "Marcus Vance",
      role: "Senior React Engineer & Reviewer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
      bio: "Marcus is obsessed with React execution mechanics and state systems. He runs our weekly benchmarking columns."
    },
    {
      name: "Elena Rostova",
      role: "AI Research Scientist & Columnist",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
      bio: "Elena studies multi-agent autonomous engineering pipelines and breaks down advanced neural network concepts into highly readable columns."
    }
  ];

  const stats = [
    { value: "150+", label: "Articles Published", icon: "bi-file-richtext" },
    { value: "50K+", label: "Monthly Readers", icon: "bi-people" },
    { value: "99.9%", label: "Curiosity Rating", icon: "bi-emoji-smile" },
    { value: "6+", label: "Global Verticals", icon: "bi-compass" }
  ];

  return (
    <div className="animate-slide-up">
      {/* 1. Immersive Storytelling Header */}
      <section className="py-5 text-center gradient-hero border-bottom" style={{ borderColor: 'var(--border-color)' }}>
        <div className="container py-4">
          <span className="badge rounded-pill bg-light text-primary px-3 py-2 mb-3 text-uppercase fw-bold shadow-sm" style={{ fontSize: '0.75rem', border: '1px solid var(--border-color)' }}>
            Our Mission & Core Values
          </span>
          <h1 className="display-4 fw-extrabold text-main mb-3">
            Pushing the Boundaries of <br />
            <span className="gradient-text">Digital Storytelling</span>
          </h1>
          <p className="lead mx-auto text-muted" style={{ maxWidth: '700px', fontSize: '1.15rem', lineHeight: '1.6' }}>
            We believe that high-quality, well-structured, and immersive reading experiences are essential tools to satisfy human curiosity in a noisy, fast-paced world.
          </p>
        </div>
      </section>

      {/* 2. Visual Content & Brand Stats */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6">
              <div className="image-zoom-container rounded-4 shadow" style={{ height: '360px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" 
                  alt="ByteBound Collaborative Team Office Workspace" 
                  className="w-100 h-100 image-zoom"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Who We Are</span>
              <h2 className="fw-bold mb-3 text-main">We build bridges between raw knowledge and clean engineering designs.</h2>
              <p className="text-muted mb-4" style={{ lineHeight: '1.7', fontSize: '1.02rem' }}>
                Founded in 2026, ByteBound started as a small, specialized collection of documentation guides written by frontend engineers. Today, we've blossomed into a premier publication covering cutting-edge technology stacks, advanced autonomous artificial intelligence, backpacking travels, and culinary methodologies.
              </p>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-start gap-3">
                  <div className="gradient-bg text-white rounded-circle p-2 d-flex align-items-center justify-content-center shadow" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-patch-check"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1 text-main">Rigorous Editorial Quality</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.92rem' }}>Every article undergoes technical validation, spelling check, and formatting review.</p>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <div className="gradient-bg text-white rounded-circle p-2 d-flex align-items-center justify-content-center shadow" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-balloon-heart"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1 text-main">Reader-First Design Aesthetics</h5>
                    <p className="text-muted mb-0" style={{ fontSize: '0.92rem' }}>No dynamic ad grids, no infinite distractions. Pure typography designed to respect your focus.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="row g-4 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="col-6 col-md-3">
                <div className="card border-0 shadow-sm p-4 rounded-4 h-100" style={{ backgroundColor: 'var(--bg-card)' }}>
                  <div className="gradient-bg text-white rounded-3 mx-auto mb-3 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '50px', height: '50px' }}>
                    <i className={`bi ${stat.icon} fs-4`}></i>
                  </div>
                  <h3 className="display-6 fw-extrabold text-main mb-1" style={{ fontFamily: 'Outfit' }}>{stat.value}</h3>
                  <span className="text-muted fw-semibold" style={{ fontSize: '0.85rem' }}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Editorial Team Grid */}
      <section className="py-5" style={{ backgroundColor: 'rgba(var(--primary-rgb), 0.01)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Behind the Keyboard</span>
            <h2 className="fw-bold text-main">The Editorial Team</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '500px', fontSize: '0.95rem' }}>
              Meet our creators, designers, and software engineers who contribute to writing the articles.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {team.map((member, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 hover-lift text-center p-4" style={{ backgroundColor: 'var(--bg-card)' }}>
                  <div className="image-zoom-container rounded-circle mx-auto mb-4 border border-3 border-light shadow" style={{ width: '130px', height: '130px' }}>
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-100 h-100 image-zoom"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <h4 className="fw-bold mb-1 text-main fs-5">{member.name}</h4>
                  <span className="badge bg-light text-primary px-3 py-1 mb-3" style={{ fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                    {member.role}
                  </span>
                  <p className="text-muted mb-0" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Newsletter Reused */}
      <Newsletter />
    </div>
  );
};

export default About;
