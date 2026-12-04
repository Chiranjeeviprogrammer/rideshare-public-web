import React, { useState } from 'react';
import { 
  ShieldCheck, Calculator, Smartphone, 
  FileText, ShieldAlert, Award 
} from 'lucide-react';

interface BecomeDriverViewProps {
  onNavigate: (view: string) => void;
}

export const BecomeDriverView: React.FC<BecomeDriverViewProps> = ({ onNavigate }) => {
  const [kmPerDay, setKmPerDay] = useState(35);
  const [seatsOffered, setSeatsOffered] = useState(3);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  // Rate formula: approximately ₹4.50 per km per passenger
  const ratePerKmPerSeat = 4.5;
  const dailyGrossFare = Math.round(kmPerDay * ratePerKmPerSeat * seatsOffered);
  const weeklyGross = dailyGrossFare * daysPerWeek;
  const monthlyGross = weeklyGross * 4;
  const driverShareMonthly = Math.round(monthlyGross * 0.85);
  const commissionMonthly = Math.round(monthlyGross * 0.15);

  return (
    <div className="become-driver-view section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-tag">Earn While You Commute</div>
          <h1 className="section-heading">Turn Empty Car Seats into Substantial Monthly Fuel Savings</h1>
          <p className="section-desc">
            Join hundreds of verified professionals who offset their daily commute expenses by sharing rides with trusted co-workers and neighbors.
          </p>
        </div>

        {/* Interactive Earnings Calculator */}
        <div className="card-glass" style={{ maxWidth: '900px', margin: '0 auto 72px', padding: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <Calculator size={26} color="var(--accent-cyan)" />
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Driver Earnings Calculator</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Daily Round-trip Distance:</span>
                  <strong style={{ color: 'var(--accent-cyan)' }}>{kmPerDay} km</strong>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  step="5"
                  value={kmPerDay} 
                  onChange={(e) => setKmPerDay(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Passenger Seats Offered:</span>
                  <strong style={{ color: 'var(--accent-cyan)' }}>{seatsOffered} Seats</strong>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="5" 
                  step="1"
                  value={seatsOffered} 
                  onChange={(e) => setSeatsOffered(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Commuting Days per Week:</span>
                  <strong style={{ color: 'var(--accent-cyan)' }}>{daysPerWeek} Days</strong>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="7" 
                  step="1"
                  value={daysPerWeek} 
                  onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
                />
              </div>
            </div>

            {/* Estimated Output Card */}
            <div style={{ background: 'rgba(35, 74, 204, 0.05)', border: '1px solid rgba(35, 74, 204, 0.25)', borderRadius: '16px', padding: '30px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estimated Monthly Net Payout</span>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent-cyan)', margin: '8px 0' }}>
                ₹{driverShareMonthly.toLocaleString('en-IN')}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '20px' }}>
                Based on ₹{dailyGrossFare}/day passenger contributions (85% driver earnings after 15% platform fee).
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderTop: '1px solid rgba(35,74,204,0.08)', paddingTop: '14px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Platform Fee (15%):</span>
                <span style={{ color: 'var(--text-main)' }}>₹{commissionMonthly.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Eligibility Requirements */}
        <div style={{ marginBottom: '72px' }}>
          <div className="section-title-wrap" style={{ marginBottom: '40px' }}>
            <h2 className="section-heading">Driver Eligibility Criteria</h2>
            <p className="section-desc">To maintain the highest standard of safety, every vehicle owner must meet these requirements.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            <div className="card-glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                <FileText size={22} />
                <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Valid Driving Licence</h4>
              </div>
              <p style={{ fontSize: '0.9rem' }}>Permanent Light Motor Vehicle (LMV) driving licence with at least 1 year of driving validity.</p>
            </div>

            <div className="card-glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#10b981' }}>
                <ShieldCheck size={22} />
                <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Vehicle Registration (RC)</h4>
              </div>
              <p style={{ fontSize: '0.9rem' }}>Valid RC certificate matching the vehicle you intend to drive with clean commercial/personal road permit.</p>
            </div>

            <div className="card-glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#f59e0b' }}>
                <Award size={22} />
                <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Active Motor Insurance</h4>
              </div>
              <p style={{ fontSize: '0.9rem' }}>Active third-party or comprehensive motor insurance policy for passenger protection.</p>
            </div>

            <div className="card-glass" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#818cf8' }}>
                <Smartphone size={22} />
                <h4 style={{ margin: 0, color: 'var(--text-main)' }}>RideShare Mobile App</h4>
              </div>
              <p style={{ fontSize: '0.9rem' }}>An Android or iOS smartphone with GPS location services enabled to handle OTPs and trip tracking.</p>
            </div>
          </div>
        </div>

        {/* Secure Document Submission Guidance */}
        <div className="card-glass" style={{ background: 'linear-gradient(135deg, rgba(14, 25, 48, 0.95) 0%, rgba(10, 16, 30, 0.95) 100%)', border: '1px solid rgba(35, 74, 204, 0.3)', padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(35, 74, 204, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShieldAlert size={26} color="var(--accent-cyan)" />
            </div>
            <div>
              <h3 style={{ marginBottom: '12px' }}>Secure In-App Document Verification Workflow</h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.7' }}>
                To safeguard your personal identity and sensitive government documents, <strong>RideShare does NOT accept driver licence uploads through web browsers or public forms</strong>.
              </p>
              <p style={{ fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.7' }}>
                All driver onboarding applications, document photos, and vehicle verification are conducted strictly inside the encrypted <strong>RideShare Mobile App</strong> with direct JWT session authorization and end-to-end admin review.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={() => {
                    alert('To begin your driver application:\n1. Launch or install the RideShare Mobile App\n2. Log in with your phone or email\n3. Tap "Profile" > "Apply to Become a Driver"\n4. Upload your Driving Licence and Vehicle RC photo\n\nOur administrative compliance team verifies applications within 24 hours!');
                  }}
                >
                  <Smartphone size={18} /> Launch Application in Mobile App
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => onNavigate('contact')}
                >
                  Have Questions? Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
