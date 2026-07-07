import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertTriangle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear errors for this field as the user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleValidation = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    if (handleValidation()) {
      setIsSubmitting(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
        
        // Reset success notification after 6 seconds
        setTimeout(() => setSubmitSuccess(false), 6000);
      }, 1200);
    }
  };

  return (
    <div className="contact-page container page-fade-in">
      <div className="contact-grid">
        {/* Contact Info Column */}
        <div className="contact-info">
          <div className="info-header">
            <h1 className="contact-title">
              Let's Start a <span className="gradient-text">Conversation</span>
            </h1>
            <p className="contact-subtitle">
              Have questions about roadmap tracks, enterprise packages, or custom career consultations? Reach out, and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="info-cards">
            <div className="info-card">
              <div className="info-card-icon">
                <Mail size={20} />
              </div>
              <div className="info-card-details">
                <h4>Email Us</h4>
                <p>support@skillpath.dev</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-icon">
                <Phone size={20} />
              </div>
              <div className="info-card-details">
                <h4>Call Support</h4>
                <p>+1 (555) 382-9281</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-icon">
                <MapPin size={20} />
              </div>
              <div className="info-card-details">
                <h4>Headquarters</h4>
                <p>100 Pine Street, San Francisco, CA 94111</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="contact-form-wrapper">
          <div className="contact-card">
            <h2 className="form-card-title">Send a Message</h2>
            
            {submitSuccess && (
              <div className="alert alert-success">
                <CheckCircle size={20} />
                <div>
                  <strong>Success!</strong> Your message has been sent. We'll be in touch soon.
                </div>
              </div>
            )}

            {Object.keys(errors).length > 0 && !submitSuccess && (
              <div className="alert alert-error">
                <AlertTriangle size={20} />
                <div>
                  <strong>Error!</strong> Please fill in all required fields correctly.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. Sarah Connor"
                />
                {errors.name && <span className="field-error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  placeholder="e.g. sarah@example.com"
                />
                {errors.email && <span className="field-error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`form-control ${errors.subject ? 'error' : ''}`}
                  placeholder="How can we help you?"
                />
                {errors.subject && <span className="field-error-text">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-control ${errors.message ? 'error' : ''}`}
                  placeholder="Write your details here..."
                ></textarea>
                {errors.message && <span className="field-error-text">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary form-submit-btn"
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
                {!isSubmitting && <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
