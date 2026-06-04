import React, { useState } from 'react';

const Contact = () => {
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [interest, setInterest] = useState('General Inquiry');
  const [message, setMessage] = useState('');

  // Status States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    // Extra validation step
    if (!name.trim() || !email.trim() || !message.trim()) {
      setValidationError('Please complete all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setValidationError('Please specify a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API transport latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset fields
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setInterest('General Inquiry');
    }, 1500);
  };

  return (
    <div className="container py-5 animate-slide-up">
      {/* Page Header */}
      <div className="text-center mb-5">
        <span className="text-muted fw-bold d-block text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Get in Touch</span>
        <h1 className="fw-extrabold display-5 text-main">
          Let's Start a <span className="gradient-text">Conversation</span>
        </h1>
        <p className="text-muted mx-auto" style={{ maxWidth: '550px', fontSize: '1.02rem' }}>
          Have technical questions, sponsorship inquiries, recipe queries, or travel suggestions? Drop us a note!
        </p>
      </div>

      <div className="row g-5 align-items-stretch">
        {/* LEFT COLUMN: Contact Details & Visual Info */}
        <div className="col-lg-5">
          <div className="card border-0 gradient-bg text-white p-4 p-md-5 rounded-4 shadow-md h-100 d-flex flex-column justify-content-between position-relative overflow-hidden">
            {/* Visual backdrop circles */}
            <div className="position-absolute top-0 end-0 opacity-25 translate-middle" style={{ width: '200px', height: '200px', borderRadius: '50%', border: '40px solid white' }}></div>
            
            <div className="position-relative" style={{ zIndex: 1 }}>
              <h3 className="fw-bold mb-4 text-white">Contact Details</h3>
              <p className="text-white-50 mb-5 pe-md-4" style={{ lineHeight: '1.7', fontSize: '0.98rem' }}>
                We review submissions daily. If you are writing regarding a technical review, content collaboration, or travel consulting, please select the appropriate category dropdown.
              </p>

              <div className="d-flex flex-column gap-4 mb-5">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '46px', height: '46px', minWidth: '46px' }}>
                    <i className="bi bi-envelope-check-fill fs-4 text-primary"></i>
                  </div>
                  <div>
                    <span className="text-white-50 d-block" style={{ fontSize: '0.8rem' }}>Write to our inbox</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.95rem' }}>hello@bytebound.com</span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '46px', height: '46px', minWidth: '46px' }}>
                    <i className="bi bi-telephone-inbound-fill fs-4 text-primary"></i>
                  </div>
                  <div>
                    <span className="text-white-50 d-block" style={{ fontSize: '0.8rem' }}>Call our headquarters</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.95rem' }}>+1 (555) 732-8488</span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white text-primary rounded-3 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '46px', height: '46px', minWidth: '46px' }}>
                    <i className="bi bi-geo-alt-fill fs-4 text-primary"></i>
                  </div>
                  <div>
                    <span className="text-white-50 d-block" style={{ fontSize: '0.8rem' }}>Main editorial room</span>
                    <span className="fw-semibold text-white" style={{ fontSize: '0.95rem' }}>584 Tech Center Plaza, San Francisco, CA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-top pt-4 text-white-50" style={{ borderColor: 'rgba(255,255,255,0.15)', fontSize: '0.9rem', zIndex: 1 }}>
              <span>Available Monday to Friday, 9:00 AM - 6:00 PM PST. Response latency is under 12 hours.</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Functional contact form */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm p-4 p-md-5 rounded-4 h-100" style={{ backgroundColor: 'var(--bg-card)' }}>
            
            {isSuccess ? (
              /* Success screen state */
              <div className="text-center my-auto py-5 animate-slide-up">
                <div className="gradient-bg d-inline-flex align-items-center justify-content-center text-white rounded-circle mb-4 shadow" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-send-check-fill fs-1"></i>
                </div>
                <h2 className="fw-bold mb-2 text-main">Message Transmitted!</h2>
                <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px', fontSize: '1.02rem' }}>
                  Thank you for writing to us. We have received your query and allocated it to our editorial queue. Expect a personal reply within 12 hours.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)} 
                  className="btn btn-premium d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-arrow-left"></i> Send Another Message
                </button>
              </div>
            ) : (
              /* Core Input Form state */
              <>
                <h3 className="fw-bold mb-4 text-main">Send a Direct Message</h3>

                {validationError && (
                  <div className="alert alert-danger border-0 d-flex align-items-center gap-2 mb-4 py-2 text-danger" style={{ borderRadius: '8px', fontSize: '0.9rem' }}>
                    <i className="bi bi-exclamation-triangle-fill fs-5"></i> {validationError}
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="d-flex flex-column gap-3">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Your Name <span className="text-danger">*</span></label>
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe" 
                        className="form-control bg-transparent py-2 shadow-none text-main"
                        style={{ borderColor: 'var(--border-color)' }}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Email Address <span className="text-danger">*</span></label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com" 
                        className="form-control bg-transparent py-2 shadow-none text-main"
                        style={{ borderColor: 'var(--border-color)' }}
                      />
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Topic Interest</label>
                      <select 
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="form-select bg-transparent py-2 shadow-none text-main"
                        style={{ borderColor: 'var(--border-color)' }}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Technical Collaboration">Technical Collaboration</option>
                        <option value="AI Multi-Agent Consultation">AI Multi-Agent Consultation</option>
                        <option value="Culinary Guest Writing">Culinary Guest Writing</option>
                        <option value="Sponsorship & Advertising">Sponsorship & Advertising</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Subject</label>
                      <input 
                        type="text" 
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="What is this regarding?" 
                        className="form-control bg-transparent py-2 shadow-none text-main"
                        style={{ borderColor: 'var(--border-color)' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label text-muted" style={{ fontSize: '0.85rem' }}>Message Body <span className="text-danger">*</span></label>
                    <textarea 
                      rows="5" 
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here, including any relevant reference details..." 
                      className="form-control bg-transparent py-2 shadow-none text-main"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                  </div>

                  <div className="mt-2 text-end">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-premium d-inline-flex align-items-center justify-content-center gap-2 px-5 py-3 shadow"
                      style={{ minWidth: '160px' }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <i className="bi bi-send"></i>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
