import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { HowItWorksView } from './views/HowItWorksView';
import { BecomeDriverView } from './views/BecomeDriverView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FaqView } from './views/FaqView';
import { PrivacyPolicyView, TermsView, CancellationPolicyView, DriverTermsView } from './views/LegalViews';
import { NotFoundView } from './views/NotFoundView';

export function App() {
  const getInitialView = () => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  };

  const [currentView, setCurrentView] = useState<string>(getInitialView);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setCurrentView(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.location.hash = view;
  };

  // Update dynamic page title
  useEffect(() => {
    const titleMap: Record<string, string> = {
      'home': 'RideShare - Verified Daily Carpooling & Intercity Rides',
      'how-it-works': 'How It Works - Transparent Carpool Matching | RideShare',
      'become-driver': 'Become a Driver - Offset 85% Commute Fuel | RideShare',
      'about': 'About Us - Urban Sustainability & Mission | RideShare',
      'contact': 'Contact Us - Help Desk & Support | RideShare',
      'faqs': 'Help Center & Frequently Asked Questions | RideShare',
      'privacy': 'Privacy Policy (Draft) | RideShare',
      'terms': 'Terms of Service (Draft) | RideShare',
      'cancellation': 'Cancellation & Refund Policy (Draft) | RideShare',
      'driver-terms': 'Driver Terms & Conditions (Draft) | RideShare',
    };

    document.title = titleMap[currentView] || 'RideShare - Verified Carpooling Platform';
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={handleNavigate} />;
      case 'how-it-works':
        return <HowItWorksView onNavigate={handleNavigate} />;
      case 'become-driver':
        return <BecomeDriverView onNavigate={handleNavigate} />;
      case 'about':
        return <AboutView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView />;
      case 'faqs':
        return <FaqView onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPolicyView />;
      case 'terms':
        return <TermsView />;
      case 'cancellation':
        return <CancellationPolicyView />;
      case 'driver-terms':
        return <DriverTermsView />;
      default:
        return <NotFoundView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar currentView={currentView} onNavigate={handleNavigate} />
      <main style={{ flex: 1 }}>
        {renderView()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
