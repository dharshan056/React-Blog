import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section className="py-5">
      <div className="container">
        <div className="glass-card p-4 p-md-5 rounded-4 shadow-md position-relative overflow-hidden text-center">
          {/* Visual abstract glow effect in background */}
          <div className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none opacity-25" 
               style={{ 
                 background: 'radial-gradient(circle at 10% 20%, rgba(var(--primary-rgb), 0.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 40%)',
                 zIndex: 0
               }}></div>

          <div className="position-relative" style={{ zIndex: 1 }}>
            <div className="gradient-bg d-inline-flex align-items-center justify-content-center text-white rounded-circle mb-3 shadow" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-send-check fs-2"></i>
            </div>
            
            <h2 className="fw-bold mb-2 fs-2">
              Join the <span className="gradient-text">ByteBound</span> Digest
            </h2>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '600px', fontSize: '1.05rem', lineHeight: '1.6' }}>
              Subscribe to unlock premium articles, high-fidelity development tutorials, deep dives into AI engineering, and culinary travel stories straight to your mailbox. Zero spam, unsubscribe anytime.
            </p>

            {subscribed ? (
              <div className="alert alert-success mx-auto d-inline-flex align-items-center gap-2 border-0 px-4 py-3 shadow-sm" style={{ borderRadius: '12px', maxWidth: '400px' }}>
                <i className="bi bi-balloon-heart-fill text-success fs-4"></i>
                <div className="text-start">
                  <strong className="d-block">You're on the list!</strong>
                  <span style={{ fontSize: '0.85rem' }}>Welcome to a world of endless curiosity.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mx-auto" style={{ maxWidth: '500px' }}>
                <div className="d-flex flex-column flex-sm-row gap-2">
                  <div className="input-group flex-grow-1">
                    <span className="input-group-text border-end-0 bg-transparent text-muted" style={{ borderColor: 'var(--border-color)' }}>
                      <i className="bi bi-envelope-open"></i>
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="form-control border-start-0 bg-transparent py-3 shadow-none text-main"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                  </div>
                  <button type="submit" className="btn-premium py-3 px-4 shadow d-flex align-items-center justify-content-center gap-2">
                    Subscribe Now <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
                <div className="form-text mt-3 text-muted" style={{ fontSize: '0.8rem' }}>
                  By subscribing, you agree with our <a href="#" className="text-decoration-none fw-medium text-main">Privacy Policy</a>.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
