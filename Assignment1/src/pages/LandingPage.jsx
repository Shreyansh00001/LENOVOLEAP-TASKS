import React from 'react';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import TestimonialSection from '../components/TestimonialSection';
import CTABanner from '../components/CTABanner';

export default function LandingPage() {
  const features = [
    {
      iconName: 'Layout',
      title: 'Frontend Development',
      description: 'Master HTML, CSS, modern JavaScript, React, Tailwind, and responsive application UI.',
      badge: 'Popular'
    },
    {
      iconName: 'Server',
      title: 'Backend Systems',
      description: 'Build robust APIs, microservices, databases, caching, and server-side state logic.',
      badge: 'Highly Requested'
    },
    {
      iconName: 'Cpu',
      title: 'Artificial Intelligence',
      description: 'Understand prompt engineering, neural network foundations, and building LLM-backed apps.',
      badge: 'New Track'
    },
    {
      iconName: 'GitBranch',
      title: 'DevOps & CI/CD',
      description: 'Learn automated workflows, Docker containerization, AWS cloud, and pipeline orchestration.',
      badge: null
    },
    {
      iconName: 'ShieldAlert',
      title: 'Cybersecurity',
      description: 'Understand vulnerability assessment, penetration testing, networks, and secure API protocols.',
      badge: null
    },
    {
      iconName: 'Database',
      title: 'Data Engineering',
      description: 'Design robust databases, data pipelines, warehousing, ETL processes, and big data analysis.',
      badge: null
    }
  ];

  return (
    <div className="landing-page page-fade-in">
      <HeroSection />
      
      {/* Features Grid Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="features-header">
            <h2 className="section-title">Explore Specialized <span className="gradient-text">Tracks</span></h2>
            <p className="section-subtitle">
              Start with a structured, step-by-step career path tailored for modern industry standards.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((f, i) => (
              <FeatureCard 
                key={i}
                iconName={f.iconName}
                title={f.title}
                description={f.description}
                badge={f.badge}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />
      <CTABanner />
    </div>
  );
}
