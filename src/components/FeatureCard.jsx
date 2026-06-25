import React from 'react';
import * as Icons from 'lucide-react';

export default function FeatureCard({ iconName, title, description, badge }) {
  // Dynamically look up Lucide icons by name
  const IconComponent = Icons[iconName] || Icons.HelpCircle;

  return (
    <div className="feature-card">
      {badge && <span className="feature-badge">{badge}</span>}
      <div className="feature-icon-wrapper">
        <IconComponent className="feature-icon" size={24} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
}
