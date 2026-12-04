import React from 'react';
import { Mail, Phone, MapPin, Shield, Heart } from 'lucide-react';
import { publicApi } from '../api';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [settings, setSettings] = React.useState<any>(null);

  React.useEffect(() => {
    publicApi.getSettings()
      .then(res => {
        if (res) setSettings(res.settings || res);
      })
      .catch(() => {});
  }, []);

  const handleNav = (id: string) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="RideShare" style={{ width: '36px', height: '36px', borderRadius: '8px' }} onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }} />
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)' }}>RideShare</span>
            </div>
            <p style={{ fontSize: '0.92rem', marginBottom: '20px', maxWidth: '320px' }}>
              Next-generation verified community carpooling. Reducing traffic, cutting carbon footprints, and making daily intercity travel affordable.
            </p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Shield size={16} color="var(--accent-cyan)" />
              <span>100% ID & License Verified Platform</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul className="footer-links">
              <li><button type="button" className="footer-link" onClick={() => handleNav('home')}>Find Rides</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('how-it-works')}>How It Works</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('become-driver')}>Become a Driver</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('about')}>About Us</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('faqs')}>Help & FAQs</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal (Drafts)</h4>
            <ul className="footer-links">
              <li><button type="button" className="footer-link" onClick={() => handleNav('privacy')}>Privacy Policy</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('terms')}>Terms of Service</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('cancellation')}>Cancellation & Refund</button></li>
              <li><button type="button" className="footer-link" onClick={() => handleNav('driver-terms')}>Driver Terms</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <ul className="footer-links" style={{ gap: '14px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <Mail size={16} color="var(--accent-cyan)" />
                <a href={`mailto:${settings?.supportEmail || 'support@rideshare.com'}`} style={{ color: 'inherit' }}>
                  {settings?.supportEmail || 'support@rideshare.com'}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <Phone size={16} color="var(--accent-cyan)" />
                <a href={`tel:${settings?.supportPhone || '+91 98765 43210'}`} style={{ color: 'inherit' }}>
                  {settings?.supportPhone || '+91 98765 43210'}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <MapPin size={16} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings?.officeAddress || 'Cyber City, HITEC City, Hyderabad, TG 500081'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} RideShare Technologies Inc. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            Built with modern architecture for sustainable urban mobility <Heart size={14} color="var(--accent-cyan)" />
          </p>
        </div>
      </div>
    </footer>
  );
};
