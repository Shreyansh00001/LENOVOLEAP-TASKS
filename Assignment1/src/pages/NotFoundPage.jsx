import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, AlertCircle } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="not-found-page container page-fade-in">
      <div className="not-found-container">
        <div className="not-found-icon-wrapper">
          <AlertCircle size={48} className="not-found-icon animate-pulse" />
        </div>
        <h1 className="not-found-code gradient-text">404</h1>
        <h2 className="not-found-title">Roadmap Not Found</h2>
        <p className="not-found-desc">
          The path you are looking for doesn't exist, has been archived, or was moved. Let's find your way back to a structured learning track.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <Home size={18} /> Return Home
          </Link>
          <Link to="/about" className="btn btn-secondary">
            <Compass size={18} /> View All Roadmaps
          </Link>
        </div>
      </div>
    </div>
  );
}
