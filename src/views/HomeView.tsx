import React, { useState, useEffect } from 'react';
import { 
  Car, ShieldCheck, MapPin, Calendar, Users, ArrowRight, 
  Sparkles, Leaf, DollarSign, Smartphone, CheckCircle, Search, Clock, Award
} from 'lucide-react';
import { publicApi } from '../api';

interface HomeViewProps {
  onNavigate: (view: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState<any>({
    activeRides: 0,
    verifiedDrivers: 0,
    registeredUsers: 0,
    ridesPublished: 0,
    completedTrips: 0,
    carbonOffsetKg: 0
  });
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [availableRides, setAvailableRides] = useState<any[]>([]);
  const [filteredRides, setFilteredRides] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loadingRides, setLoadingRides] = useState(false);

  useEffect(() => {
    publicApi.getStats()
      .then(res => {
        if (res) {
          setStats(res.stats || res);
        }
      })
      .catch(() => {});

    publicApi.getAvailableRides()
      .then(rides => {
        if (Array.isArray(rides)) {
          setAvailableRides(rides);
          setFilteredRides(rides.slice(0, 4));
        }
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingRides(true);
    setHasSearched(true);

    setTimeout(() => {
      const filtered = availableRides.filter(r => {
        const matchOrigin = !origin || (r.origin && r.origin.toLowerCase().includes(origin.toLowerCase()));
        const matchDest = !destination || (r.destination && r.destination.toLowerCase().includes(destination.toLowerCase()));
        return matchOrigin && matchDest;
      });
      setFilteredRides(filtered);
      setLoadingRides(false);
    }, 300);
  };

  // Pre-launch Waitlist State
  const [wlName, setWlName] = useState('');
  const [wlEmail, setWlEmail] = useState('');
  const [wlCity, setWlCity] = useState('');
  const [wlRole, setWlRole] = useState<'PASSENGER' | 'DRIVER'>('PASSENGER');
  const [wlLoading, setWlLoading] = useState(false);
  const [wlSuccess, setWlSuccess] = useState<string | null>(null);
  const [wlError, setWlError] = useState<string | null>(null);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wlEmail.trim() || !wlEmail.includes('@')) {
      setWlError('Please provide a valid email address.');
      return;
    }
    setWlLoading(true);
    setWlError(null);
    try {
      const res = await publicApi.joinWaitlist({
        name: wlName.trim() || undefined,
        email: wlEmail.trim(),
        city: wlCity.trim() || undefined,
        role: wlRole,
        consent: true
      });
      setWlSuccess(res.message || 'You have secured early waitlist access!');
      setWlEmail('');
      setWlName('');
      setWlCity('');
    } catch (err: any) {
      setWlError(err.message || 'Failed to join waitlist. Please try again.');
    } finally {
      setWlLoading(false);
    }
  };

  return (
    <div className="home-view">
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: '70px', paddingBottom: '90px' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <div className="section-tag">
              <Sparkles size={14} /> The Smarter Way to Commute Together
            </div>
            <h1 style={{ marginBottom: '24px' }}>
              Share Your Journey. <br />
              <span className="brand-gradient">Split Costs. Travel Verified.</span>
            </h1>
            <p className="section-desc" style={{ maxWidth: '640px', margin: '0 auto 40px', fontSize: '1.2rem' }}>
              Connect with verified daily carpoolers on your route. Save up to 70% on travel expenses while reducing traffic congestion and urban emissions.
            </p>

            {/* Pre-Launch Early Access Waitlist Card */}
            <div className="card-glass" style={{ maxWidth: '680px', margin: '0 auto 44px', padding: '28px 24px', border: '1px solid rgba(0, 229, 255, 0.25)', boxShadow: '0 8px 32px rgba(0, 229, 255, 0.1)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(0, 229, 255, 0.12)', border: '1px solid rgba(0, 229, 255, 0.3)', borderRadius: '999px', padding: '4px 14px', fontSize: '11px', color: '#00E5FF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '12px' }}>
                <Sparkles size={13} /> Pre-Launch Priority Access
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '6px' }}>
                Be First When RideShare Launches in Your City
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 20px' }}>
                Join the verified commuter waitlist. Zero booking fees during launch month & priority route reservation.
              </p>

              {wlSuccess ? (
                <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid #10B981', color: '#34D399', borderRadius: '12px', padding: '16px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <CheckCircle size={20} color="#10B981" />
                  <span>{wlSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleJoinWaitlist} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '4px' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${wlRole === 'PASSENGER' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setWlRole('PASSENGER')}
                    >
                      I Want to Ride (Passenger)
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${wlRole === 'DRIVER' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setWlRole('DRIVER')}
                    >
                      I Want to Drive (Driver)
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Your Full Name"
                      value={wlName}
                      onChange={(e) => setWlName(e.target.value)}
                    />
                    <input
                      type="email"
                      required
                      className="form-input"
                      placeholder="Your Email Address *"
                      value={wlEmail}
                      onChange={(e) => setWlEmail(e.target.value)}
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="City (e.g. Bengaluru, Hyderabad)"
                      value={wlCity}
                      onChange={(e) => setWlCity(e.target.value)}
                    />
                  </div>

                  {wlError && (
                    <div style={{ color: '#EF4444', fontSize: '0.85rem' }}>{wlError}</div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                    <div style={{ fontSize: '0.78rem', color: '#64748B', textAlign: 'left' }}>
                      &#128274; 100% spam-free. We strictly respect your privacy.
                    </div>
                    <button type="submit" disabled={wlLoading} className="btn btn-primary" style={{ minWidth: '160px' }}>
                      {wlLoading ? 'Reserving...' : 'Join Waitlist Now'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '56px' }}>
              <button 
                type="button" 
                className="btn btn-primary btn-lg" 
                onClick={() => {
                  const el = document.getElementById('search-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Search size={20} /> Find a Ride
              </button>
              <button 
                type="button" 
                className="btn btn-secondary btn-lg" 
                onClick={() => onNavigate('become-driver')}
              >
                <ShieldCheck size={20} color="var(--accent-cyan)" /> Offer a Ride
              </button>
            </div>
          </div>

          {/* Interactive Search Widget */}
          <div id="search-section" className="card-glass" style={{ maxWidth: '960px', margin: '0 auto', padding: '24px' }}>
            <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr)) auto', gap: '16px', alignItems: 'flex-end' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} color="var(--accent-cyan)" /> Leaving From
                </label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Hitec City, Gachibowli..." 
                  value={origin} 
                  onChange={(e) => setOrigin(e.target.value)} 
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} color="#10b981" /> Going To
                </label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Secunderabad, Airport..." 
                  value={destination} 
                  onChange={(e) => setDestination(e.target.value)} 
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={15} color="#f59e0b" /> Date
                </label>
                <input 
                  type="date" 
                  className="form-input" 
                  defaultValue={new Date().toISOString().split('T')[0]} 
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ height: '48px', padding: '0 28px' }}>
                <Search size={18} /> Search
              </button>
            </form>

            {/* Live Search Results / Available Rides Preview */}
            <div style={{ marginTop: '28px', borderTop: '1px solid var(--border-subtle)', paddingTop: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Car size={16} color="var(--accent-cyan)" /> 
                  {hasSearched ? 'Search Results' : 'Available Active Rides'}
                </h4>
                <span className="badge badge-cyan">{filteredRides.length} available</span>
              </div>

              {loadingRides ? (
                <p style={{ textAlign: 'center', padding: '20px' }}>Loading rides from network...</p>
              ) : filteredRides.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                  <Car size={32} color="var(--text-dim)" style={{ marginBottom: '8px' }} />
                  <p style={{ color: 'var(--text-muted)' }}>No live rides matching this route at the moment.</p>
                  <button 
                    type="button" 
                    className="btn btn-outline btn-sm" 
                    style={{ marginTop: '12px' }}
                    onClick={() => { setOrigin(''); setDestination(''); setFilteredRides(availableRides.slice(0, 4)); setHasSearched(false); }}
                  >
                    View All Active Rides
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                  {filteredRides.map((ride) => (
                    <div 
                      key={ride.id} 
                      style={{ 
                        background: 'rgba(11, 17, 30, 0.9)', 
                        border: '1px solid var(--border-subtle)', 
                        borderRadius: '12px', 
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                          <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Clock size={13} /> {ride.departureTime ? new Date(ride.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Scheduled'}
                          </span>
                          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                            ₹{ride.pricePerSeat ?? ride.fare ?? 0}
                          </span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#fff' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)' }} />
                            <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {ride.origin || ride.pickupLocation || 'Origin'}
                            </strong>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#fff' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                            <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {ride.destination || ride.dropoffLocation || 'Destination'}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Users size={13} /> {ride.availableSeats ?? 0} seats left
                        </span>
                        <button 
                          type="button" 
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            alert(`To book ride #${ride.id} from ${ride.origin || ride.pickupLocation} to ${ride.destination || ride.dropoffLocation}, please open the RideShare Mobile App!`);
                          }}
                        >
                          Book Seat
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Ticker (100% Database Driven) */}
      <section style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(12, 18, 32, 0.6)', padding: '36px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff' }}>
                {stats.registeredUsers != null ? `${stats.registeredUsers}` : '0'}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Verified Commuters</p>
            </div>
            <div>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                {stats.verifiedDrivers != null ? `${stats.verifiedDrivers}` : '0'}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Approved Drivers</p>
            </div>
            <div>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#10b981' }}>
                {stats.completedTrips != null ? `${stats.completedTrips}` : stats.ridesPublished != null ? `${stats.ridesPublished}` : '0'}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Trips Completed</p>
            </div>
            <div>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#f59e0b' }}>
                {stats.carbonOffsetKg != null ? `${stats.carbonOffsetKg} kg` : '0 kg'}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>CO₂ Carbon Saved</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works 3-Step */}
      <section className="section">
        <div className="container">
          <div className="section-title-wrap">
            <div className="section-tag">Simple & Transparent</div>
            <h2 className="section-heading">How RideShare Works in 3 Steps</h2>
            <p className="section-desc">Zero friction carpooling whether you are driving or hitching a ride.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            <div className="card-glass">
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(0, 229, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <Search size={26} color="var(--accent-cyan)" />
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', letterSpacing: '0.05em' }}>STEP 01</span>
              <h3 style={{ margin: '8px 0 12px', fontSize: '1.3rem' }}>Search or Offer a Trip</h3>
              <p>Riders search routes by origin, destination and time. Drivers publish empty seats on their daily commuting paths in seconds.</p>
            </div>

            <div className="card-glass">
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <ShieldCheck size={26} color="#10b981" />
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10b981', letterSpacing: '0.05em' }}>STEP 02</span>
              <h3 style={{ margin: '8px 0 12px', fontSize: '1.3rem' }}>Match & OTP Verification</h3>
              <p>Review co-traveler profiles and ratings. Every trip begins with a 4-digit security OTP exchanged directly with your driver.</p>
            </div>

            <div className="card-glass">
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <DollarSign size={26} color="#f59e0b" />
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f59e0b', letterSpacing: '0.05em' }}>STEP 03</span>
              <h3 style={{ margin: '8px 0 12px', fontSize: '1.3rem' }}>Split Costs Seamlessly</h3>
              <p>Riders pay transparently via cash or online gateway. Drivers keep 85% of passenger fares to offset petrol and maintenance.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button type="button" className="btn btn-outline" onClick={() => onNavigate('how-it-works')}>
              Explore Detailed Flow & Pricing <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Dual Value Proposition: Rider vs Driver */}
      <section className="section" style={{ background: 'rgba(12, 18, 32, 0.4)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <div className="section-tag">Tailored Benefits</div>
            <h2 className="section-heading">Built for Both Sides of the Commute</h2>
            <p className="section-desc">Whether you own a car or need a comfortable seat, RideShare delivers unbeatable value.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
            {/* Riders */}
            <div className="card-glass" style={{ borderTop: '3px solid var(--accent-cyan)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <Users size={28} color="var(--accent-cyan)" />
                <h3 style={{ margin: 0 }}>For Daily Riders</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>70% Cheaper than Cabs:</strong> Travel in AC comfort without surge multipliers or solo taxi prices.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>100% ID Verified Drivers:</strong> Every driver’s driving licence and RC document are verified by RideShare admins.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>Flexible Payment:</strong> Pay driver directly in cash upon arrival or prepay online through Razorpay.</div>
                </li>
              </ul>
              <button type="button" className="btn btn-outline" style={{ width: '100%' }} onClick={() => onNavigate('home')}>
                Search Rides Today
              </button>
            </div>

            {/* Drivers */}
            <div className="card-glass" style={{ borderTop: '3px solid #10b981' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <Award size={28} color="#10b981" />
                <h3 style={{ margin: 0 }}>For Vehicle Owners</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>Recover Daily Fuel Costs:</strong> Offset up to ₹15,000/month by carrying passengers already on your route.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>Full Control of Your Vehicle:</strong> Choose who joins your ride. Accept or decline booking requests with 1-tap.</div>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div><strong>Transparent 15% Commission:</strong> No hidden deductions, no surprise platform fees. Instant ledger tracking.</div>
                </li>
              </ul>
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => onNavigate('become-driver')}>
                Become an Approved Driver
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Safety First Guarantee */}
      <section className="section">
        <div className="container">
          <div className="card-glass" style={{ background: 'linear-gradient(135deg, rgba(17, 26, 45, 0.9) 0%, rgba(12, 18, 32, 0.95) 100%)', padding: '48px 36px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '36px', alignItems: 'center' }}>
              <div>
                <div className="section-tag" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)', color: '#10b981' }}>
                  <ShieldCheck size={14} /> Zero Compromise Safety
                </div>
                <h2>Your Security is our Foundation</h2>
                <p style={{ marginTop: '16px', marginBottom: '24px' }}>
                  We built RideShare from the ground up with verification checkpoints at every phase of the journey. We never allow unvetted drivers or unverified accounts.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle size={16} color="var(--accent-cyan)" />
                    <span style={{ color: '#fff', fontSize: '0.92rem' }}>Manual Admin Review of Govt Driving Licences & Registration</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle size={16} color="var(--accent-cyan)" />
                    <span style={{ color: '#fff', fontSize: '0.92rem' }}>Mandatory Trip-Start OTP verification for Rider Security</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle size={16} color="var(--accent-cyan)" />
                    <span style={{ color: '#fff', fontSize: '0.92rem' }}>24/7 Dedicated Ticket Dispatcher & Audit Log Monitoring</span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.25)', padding: '36px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                <Leaf size={48} color="#10b981" style={{ marginBottom: '16px' }} />
                <h3 style={{ marginBottom: '8px' }}>Sustainable Urban Transit</h3>
                <p style={{ fontSize: '0.92rem', marginBottom: '20px' }}>
                  Every full carpool removes 3 single-occupancy vehicles from city roads, saving up to 4.2 kg of CO₂ per 20km trip.
                </p>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('about')}>
                  Read Our Sustainability Mission
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Download Callout */}
      <section className="section" style={{ paddingBottom: '100px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <Smartphone size={44} color="var(--accent-cyan)" style={{ marginBottom: '16px' }} />
            <h2>Experience RideShare on Mobile</h2>
            <p style={{ marginTop: '12px', marginBottom: '32px' }}>
              Built with React Native & Expo for iOS and Android. Enjoy instant push notifications, real-time geolocation tracking, and offline OTP tokens.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.06)', 
                border: '1px solid var(--border-subtle)', 
                borderRadius: '12px', 
                padding: '12px 24px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                cursor: 'pointer' 
              }}>
                <Smartphone size={24} color="#fff" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Available for Android</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>Expo Mobile App</div>
                </div>
              </div>

              <div style={{ 
                background: 'rgba(255,255,255,0.06)', 
                border: '1px solid var(--border-subtle)', 
                borderRadius: '12px', 
                padding: '12px 24px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                cursor: 'pointer' 
              }}>
                <Smartphone size={24} color="#fff" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Available for iOS</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>Apple TestFlight</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
