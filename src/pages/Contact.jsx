import { useState } from 'react';
import { CheckCircle2, Clock, Info, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmittedData({
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have feedback or questions about FoodieHub? Reach out using the demo form below.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <article className="info-card">
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Get in Touch</h2>
                <ul className="footer-contact-list" style={{ color: 'var(--color-text-muted)' }}>
                  <li>
                    <MapPin size={18} />
                    <span>42 MG Road, Indiranagar, Bengaluru, Karnataka 560038 (Demo Address)</span>
                  </li>
                  <li>
                    <Phone size={18} />
                    <span>+91 98765 43210</span>
                  </li>
                  <li>
                    <Mail size={18} />
                    <span>hello@foodiehub.demo</span>
                  </li>
                  <li>
                    <Clock size={18} />
                    <span>Customer Support: 10:00 AM &ndash; 11:30 PM Daily</span>
                  </li>
                </ul>
              </article>

              <div className="demo-banner">
                <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Frontend Demonstration:</strong> This contact form validates your input
                  directly in the browser and previews your message locally. Messages are not sent
                  to a live backend server.
                </div>
              </div>
            </div>

            <div className="checkout-card">
              <h2>Send a Message</h2>

              {submittedData ? (
                <div
                  style={{
                    backgroundColor: 'var(--color-success-soft)',
                    border: '1px solid #bbf7d0',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.35rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      color: 'var(--color-success)',
                      fontWeight: 700,
                      marginBottom: '0.6rem',
                    }}
                  >
                    <CheckCircle2 size={20} />
                    Form Validated Successfully (Demo Mode)
                  </div>
                  <p style={{ fontSize: '0.92rem', color: '#166534', marginBottom: '0.85rem' }}>
                    Thank you, <strong>{submittedData.name}</strong> ({submittedData.email}). Your
                    inquiry was validated locally for this demonstration &mdash; no email or server
                    request was sent.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSubmittedData(null)}
                  >
                    Submit Another Demo Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                  noValidate
                >
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                      placeholder="Write your question or feedback..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg">
                    <Send size={17} />
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
