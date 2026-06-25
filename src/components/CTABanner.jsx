import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-content">
            <div className="cta-icon-badge">
              <Sparkles size={18} />
            </div>
            <h2 className="cta-title">Ready to Design Your Learning Path?</h2>
            <p className="cta-desc">
              Join over 25,000+ developers, designers, and project managers mapping out their career success. It's completely free to start.
            </p>
            <div className="cta-buttons">
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
              <Link to="/contact" className="btn btn-primary cta-btn-primary">
                Get Started Now <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
