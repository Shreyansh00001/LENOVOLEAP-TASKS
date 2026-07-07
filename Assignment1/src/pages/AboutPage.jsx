import React from 'react';
import { Compass, Users, CheckCircle, Award, Target, BookOpen } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { value: '25,000+', label: 'Active Learners', icon: Users },
    { value: '50+', label: 'Expert Roadmaps', icon: Compass },
    { value: '120k+', label: 'Completed Milestones', icon: CheckCircle },
  ];

  const steps = [
    {
      number: '01',
      title: 'Choose a Career Track',
      desc: 'Pick from Frontend, Backend, AI, DevOps, or Data Engineering tracks curated by industry leads.'
    },
    {
      number: '02',
      title: 'Track Your Progress',
      desc: 'Mark modules as completed, check off sub-skills, and visualize your daily learning milestones.'
    },
    {
      number: '03',
      title: 'Practice & Apply',
      desc: 'Engage with recommended practical projects, coding exercises, and real-world system designs.'
    },
    {
      number: '04',
      title: 'Deploy to Production',
      desc: 'Synthesize your skills into a capstone, prepare for mock interviews, and share your verified portfolio.'
    }
  ];

  return (
    <div className="about-page container page-fade-in">
      {/* Intro Header */}
      <section className="about-hero">
        <h1 className="about-title">
          Empowering Learners to <span className="gradient-text">Navigate Tech</span>
        </h1>
        <p className="about-subtitle">
          SkillPath is a modern developer roadmap platform. We simplify the upskilling journey by providing structured, interactive, and community-curated learning paths that replace chaotic resources with clear destinations.
        </p>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((s, index) => {
            const Icon = s.icon;
            return (
              <div key={index} className="stat-card">
                <div className="stat-icon-wrapper">
                  <Icon size={24} />
                </div>
                <h3 className="stat-value">{s.value}</h3>
                <p className="stat-label">{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Advantages */}
      <section className="values-section">
        <h2 className="section-title text-center">Why SkillPath?</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-header">
              <Target className="value-icon" size={24} />
              <h3>Curated Pathing</h3>
            </div>
            <p>Every step in our roadmaps is thoroughly reviewed to avoid outdated tutorials and provide absolute clarity on what to study next.</p>
          </div>

          <div className="value-card">
            <div className="value-header">
              <BookOpen className="value-icon" size={24} />
              <h3>Practical Emphasis</h3>
            </div>
            <p>We do not just give reading lists; we provide project checkpoints and resources to build real applications to build your portfolio.</p>
          </div>

          <div className="value-card">
            <div className="value-header">
              <Award className="value-icon" size={24} />
              <h3>Shareable Milestones</h3>
            </div>
            <p>Earn milestone badges and easily share your learning progress on LinkedIn and GitHub to showcase your technical growth.</p>
          </div>
        </div>
      </section>

      {/* The Journey Steps */}
      <section className="timeline-section">
        <h2 className="section-title text-center">How It <span className="gradient-text">Works</span></h2>
        <p className="section-subtitle text-center">Follow this proven methodology to transition your skills effectively.</p>
        
        <div className="timeline-container">
          {steps.map((step, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-number-box">
                <span className="timeline-number">{step.number}</span>
              </div>
              <div className="timeline-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
