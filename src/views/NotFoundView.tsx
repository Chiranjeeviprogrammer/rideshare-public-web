import React from 'react';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';

export const NotFoundView: React.FC<{ onNavigate: (view: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="section" style={{ padding: '120px 0', textAlign: 'center' }}>
      <div className="container">
        <div style={{ maxWidth: '540px', margin: '0 auto' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <AlertCircle size={36} color="#ef4444" />
          </div>
          <h1 style={{ fontSize: '3rem', marginBottom: '12px' }}>404</h1>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '16px', color: 'var(--text-main)' }}>Route Not Found</h2>
          <p style={{ marginBottom: '32px' }}>
            The page or route you are looking for does not exist or has been moved to a different destination.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('home')}>
              <Home size={18} /> Return to Homepage
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
              <ArrowLeft size={18} /> Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
