import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

export default function TestimonialSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Frontend Developer at Canva',
      text: 'SkillPath completely changed how I learn. Instead of hopping from one random YouTube video to another, I had a clear roadmap. The structure was what helped me land my dream role.',
      rating: 5,
      avatarBg: '#a78bfa',
      initials: 'SJ',
      tag: 'Self-Taught'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Backend Engineer at Stripe',
      text: 'As a computer science student, I lacked the real-world tool knowledge required for internship roles. SkillPath bridged that gap. The roadmap node interactions are exactly what is used in production.',
      rating: 5,
      avatarBg: '#f472b6',
      initials: 'MC',
      tag: 'CS Major'
    },
    {
      id: 3,
      name: 'David Kojo',
      role: 'Cloud Architect at AWS',
      text: 'I transitioned from marketing into cloud engineering in 9 months. SkillPath kept me accountable. The roadmap checkpoints are perfect for chunking down massive specifications into daily study habits.',
      rating: 5,
      avatarBg: '#60a5fa',
      initials: 'DK',
      tag: 'Career Switcher'
    }
  ];

  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="testimonial-header">
          <h2 className="section-title">Loved by <span className="gradient-text">Future Experts</span></h2>
          <p className="section-subtitle">
            See how self-guided learners and career switchers reached their professional destinations.
          </p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="star-icon" size={16} fill="currentColor" />
                ))}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              
              <div className="testimonial-user">
                <div className="avatar" style={{ backgroundColor: t.avatarBg }}>
                  {t.initials}
                </div>
                <div className="user-info">
                  <h4 className="user-name">
                    {t.name}
                    <span className="verified-badge" title="Verified Learner">
                      <ShieldCheck size={14} />
                    </span>
                  </h4>
                  <span className="user-role">{t.role}</span>
                </div>
              </div>
              
              <div className="card-footer-badge">
                <span>{t.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
