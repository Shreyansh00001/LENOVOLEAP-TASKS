import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code, Database, Globe, Shield } from 'lucide-react';

export default function HeroSection() {
  const [activeNode, setActiveNode] = useState(0);

  const nodes = [
    { id: 0, label: 'HTML/CSS/JS', role: 'Foundation', details: 'Core languages for web structure, styling, and interactivity.', icon: Code },
    { id: 1, label: 'React / Next.js', role: 'Frontend Framework', details: 'Component architecture, state management, and modern SSR tools.', icon: Globe },
    { id: 2, label: 'Node.js / Databases', role: 'Backend Services', details: 'REST APIs, server operations, SQL/NoSQL schemas.', icon: Database },
    { id: 3, label: 'System Design / Security', role: 'Engineering Lead', details: 'Scalable architecture, API gateways, and authorization protocols.', icon: Shield },
  ];

  return (
    <section className="hero-section">
      <div className="hero-container container">
        <div className="hero-grid">
          {/* Hero Copy */}
          <div className="hero-content">
            <div className="hero-tag">
              <Sparkles size={14} className="hero-tag-icon" />
              <span>SkillPath Version 2.0 is Live</span>
            </div>
            <h1 className="hero-title">
              Navigate Your Career with <span className="gradient-text">Structured Roadmaps</span>
            </h1>
            <p className="hero-subtitle">
              Don't get lost in the sea of resources. Build skill paths, track milestones, and master in-demand technologies with tailored learning tracks.
            </p>
            <div className="hero-actions">
              <Link to="/about" className="btn btn-primary">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Support
              </Link>
            </div>
          </div>

          {/* Interactive Career Path Widget */}
          <div className="hero-visual">
            <div className="roadmap-preview-card">
              <div className="card-header-bar">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
                <span className="card-header-title">Live Roadmap Preview</span>
              </div>
              
              <div className="roadmap-flow">
                {nodes.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div 
                      key={node.id} 
                      className={`roadmap-node ${activeNode === index ? 'active' : ''}`}
                      onClick={() => setActiveNode(index)}
                    >
                      <div className="roadmap-node-indicator">
                        <div className="roadmap-node-dot">
                          <Icon size={14} />
                        </div>
                        {index < nodes.length - 1 && <div className="roadmap-node-line"></div>}
                      </div>
                      <div className="roadmap-node-content">
                        <h4 className="roadmap-node-title">{node.label}</h4>
                        <span className="roadmap-node-role">{node.role}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="roadmap-details-box">
                <h5 className="details-title">{nodes[activeNode].role} Details</h5>
                <p className="details-text">{nodes[activeNode].details}</p>
                <div className="details-tip">
                  <span className="tip-badge">Click node above to explore</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
