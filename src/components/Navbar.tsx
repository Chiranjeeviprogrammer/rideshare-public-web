import React from 'react';
import { BookOpen, Menu, X, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'become-driver', label: 'Become a Driver' },
    { id: 'about', label: 'About Us' },
    { id: 'faqs', label: 'Help & FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNav('home'); }} className="brand-link">
          <img src={`${import.meta.env.BASE_URL}brand/rideshare-logo.png`} alt="" className="brand-logo" onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }} />
          <span className="brand-gradient">RideShare</span>
        </a>

        <nav>
          <ul className="nav-menu">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`nav-link ${currentView === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm btn-portal"
            onClick={() => handleNav('become-driver')}
          >
            <ShieldCheck size={16} /> Driver Onboarding
          </button>
          <a className="btn btn-secondary btn-sm" href={import.meta.env.BASE_URL + 'guides/'}>
            <BookOpen size={16} aria-hidden /> Explore
          </a>
          <button
            type="button"
            className="mobile-toggle"
            aria-label="Toggle navigation menu" aria-expanded={mobileOpen} aria-controls="public-mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer open" id="public-mobile-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentView === item.id ? 'active' : ''}`}
              style={{ textAlign: 'left', padding: '10px 0', fontSize: '1.1rem' }}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => handleNav('become-driver')}
            >
              Become a Driver
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleNav('contact')}
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
