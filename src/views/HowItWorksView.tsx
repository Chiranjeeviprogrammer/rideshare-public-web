import React from 'react';
import { 
  ArrowRight, ShieldCheck, DollarSign, 
  MapPin, AlertCircle
} from 'lucide-react';

interface HowItWorksViewProps {
  onNavigate: (view: string) => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ onNavigate }) => {
  return (
    <div className="how-it-works-view section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-tag">End-to-End Workflow</div>
          <h1 className="section-heading">How Carpooling Works on RideShare</h1>
          <p className="section-desc">
            A secure, automated platform matching commuters traveling in the same direction. Here is how each trip is organized from departure to arrival.
          </p>
        </div>

        {/* Rider Journey */}
        <div style={{ marginBottom: '80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(35, 74, 204, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={22} color="var(--accent-cyan)" />
            </div>
            <h2>The Passenger / Rider Experience</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
            <div className="card-glass">
              <span className="badge badge-cyan" style={{ marginBottom: '14px' }}>Step 1</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Register & Search</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Sign up with your verified email and phone number. Enter your pickup point, drop-off destination, and desired departure time to see drivers already heading your way.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-cyan" style={{ marginBottom: '14px' }}>Step 2</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Book & Lock In Fare</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Review driver details, vehicle model, and passenger ratings. Select your seats with upfront transparent pricing—never subject to surge spikes or hidden surcharges.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-cyan" style={{ marginBottom: '14px' }}>Step 3</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Board with 4-Digit OTP</h3>
              <p style={{ fontSize: '0.92rem' }}>
                When your driver arrives at the designated pickup stop, share your unique 4-digit ride OTP. The driver cannot start the meter or trip in the system without this verified code.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-cyan" style={{ marginBottom: '14px' }}>Step 4</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Arrive & Settle Payment</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Upon reaching your destination, pay the agreed fare in cash directly to your driver or pay digitally via Razorpay UPI / Cards. Rate your travel companion to keep the network trusted.
              </p>
            </div>
          </div>
        </div>

        {/* Driver Journey */}
        <div style={{ marginBottom: '80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={22} color="var(--success)" />
            </div>
            <h2>The Vehicle Owner / Driver Experience</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
            <div className="card-glass">
              <span className="badge badge-emerald" style={{ marginBottom: '14px' }}>Step 1</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Submit Documents</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Vehicle owners upload their government Driving Licence and Vehicle Registration Certificate (RC) securely through the mobile app.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-emerald" style={{ marginBottom: '14px' }}>Step 2</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Admin Verification Review</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Our operations team reviews document authenticity within 24 hours. Once verified, your status is activated from Rider to certified Driver.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-emerald" style={{ marginBottom: '14px' }}>Step 3</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Publish Your Daily Route</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Going to the office or intercity? Post your start location, route stops, available seats, and departure window in less than 60 seconds.
              </p>
            </div>

            <div className="card-glass">
              <span className="badge badge-emerald" style={{ marginBottom: '14px' }}>Step 4</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Collect & Keep 85%</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Collect cash or digital earnings. RideShare deducts a standard 15% platform commission automatically tracked in your Driver Ledger dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing & Fee Structure Breakdown */}
        <div className="card-glass" style={{ padding: '40px', background: 'var(--bg-glass)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <DollarSign size={28} color="var(--accent-cyan)" />
            <h2 style={{ fontSize: '1.6rem' }}>Transparent Economics & Fee Policy</h2>
          </div>

          <p style={{ marginBottom: '28px' }}>
            We believe in complete mathematical transparency. We do not take hidden cuts from fuel allowances or inflate prices dynamically.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px' }}>
            <div style={{ background: 'rgba(35,74,204,0.03)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '12px' }}>
                Example Fare Calculation
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Passenger Ride Fare:</span>
                  <strong style={{ color: 'var(--text-main)' }}>₹400.00</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Driver Share (85%):</span>
                  <strong style={{ color: '#10b981' }}>₹340.00</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Platform Commission (15%):</span>
                  <strong style={{ color: 'var(--accent-cyan)' }}>₹60.00</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid rgba(35,74,204,0.08)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Fixed Service Fee:</span>
                  <span style={{ color: 'var(--text-main)' }}>₹20.00</span>
                </div>
              </div>
            </div>

            <div style={{ background: 'rgba(35,74,204,0.03)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: '1.1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle size={18} /> Cash Rides & Commission Settlement
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                When riders pay in cash, the driver collects the full ₹400 directly. The platform commission of ₹60 is recorded as outstanding in the driver's ledger.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6', marginTop: '10px' }}>
                If accumulated cash commissions exceed the <strong>₹500 threshold</strong>, drivers simply settle their balance in the mobile app via UPI to continue publishing new rides.
              </p>
            </div>
          </div>

          <div style={{ marginTop: '36px', textAlign: 'center' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('become-driver')}>
              Apply as Driver Now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
