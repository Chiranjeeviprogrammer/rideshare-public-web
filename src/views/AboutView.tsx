import React, { useState, useEffect } from 'react';
import { Leaf, ShieldCheck, Users, Zap, MapPin } from 'lucide-react';
import { publicApi } from '../api';

interface AboutViewProps {
  onNavigate?: (view: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate: _onNavigate }) => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    publicApi.getStats()
      .then(res => {
        if (res) setStats(res.stats || res);
      })
      .catch(() => {});
  }, []);

  const carbonKg = stats?.carbonOffsetKg != null ? stats.carbonOffsetKg : 0;
  const carbonText = carbonKg >= 1000 ? `${(carbonKg / 1000).toFixed(1)}t` : `${carbonKg} kg`;

  return (
    <div className="about-view section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-tag">Our Mission & Purpose</div>
          <h1 className="section-heading">Rethinking Urban Commuting from the Road Up</h1>
          <p className="section-desc">
            Millions of empty car seats travel the same highways every morning. RideShare was engineered to transform individual traffic into a collaborative, economical, and eco-friendly journey.
          </p>
        </div>

        {/* Vision Statement */}
        <div className="card-glass" style={{ maxWidth: '960px', margin: '0 auto 64px', padding: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '32px', alignItems: 'center' }}>
            <div>
              <span className="badge badge-cyan" style={{ marginBottom: '16px' }}>The Core Philosophy</span>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>Shared Transit Built on Absolute Trust</h2>
              <p style={{ lineHeight: '1.7', marginBottom: '16px' }}>
                We believe that reliable daily commuting does not require surging taxi rates or standing in packed transit lines. By verifying working professionals and vehicle owners through a rigorous compliance workflow, we provide a comfortable, friendly, and reliable ride every day.
              </p>
              <p style={{ lineHeight: '1.7' }}>
                Every trip organized on RideShare reduces single-occupancy vehicles, slashes fuel expenditure by up to 70%, and directly cuts urban nitrogen and carbon emissions.
              </p>
            </div>
            <div style={{ background: 'rgba(35, 74, 204, 0.03)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
              <Leaf size={48} color="var(--success)" style={{ marginBottom: '16px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#10b981' }}>{carbonText}</div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>Real Cumulative CO₂ Offset by Verified Commuters</p>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div style={{ marginBottom: '72px' }}>
          <div className="section-title-wrap" style={{ marginBottom: '40px' }}>
            <h2 className="section-heading">The Four Pillars of RideShare</h2>
            <p className="section-desc">Principles guiding our platform engineering, business rules, and security controls.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '24px' }}>
            <div className="card-glass">
              <ShieldCheck size={32} color="var(--accent-cyan)" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Rigorous Verification</h3>
              <p style={{ fontSize: '0.9rem' }}>
                No driver can publish a trip without manual administrator review of their driving licence and vehicle registration. Riders are protected by mandatory trip OTPs.
              </p>
            </div>

            <div className="card-glass">
              <Zap size={32} color="#f59e0b" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Fair Platform Economics</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Vehicle owners keep 85% of passenger fares. Zero surge pricing algorithms, zero obscure fee cuts, and full transparent ledger accounting.
              </p>
            </div>

            <div className="card-glass">
              <Leaf size={32} color="var(--success)" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Environmental Impact</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Urban mobility accounts for over 23% of metropolitan carbon emissions. Sharing 3 seats in an active car removes 2 additional vehicles entirely from rush hour.
              </p>
            </div>

            <div className="card-glass">
              <Users size={32} color="#818cf8" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Verified Community</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Every rider and driver is reviewed and rated after each journey. Our operations center actively reviews user reports and suspends bad actors immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Operating Hubs */}
        <div className="card-glass" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <MapPin size={26} color="var(--accent-cyan)" />
            <h2 style={{ fontSize: '1.4rem', margin: 0 }}>Active Operational Corridors</h2>
          </div>

          <p style={{ marginBottom: '24px', fontSize: '0.95rem' }}>
            RideShare is actively serving key technology corridors and intercity arterial highways:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
            <div style={{ background: 'rgba(35,74,204,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Hyderabad Metro</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>HITEC City • Gachibowli • Madhapur • Secunderabad • Shamshabad Airport</span>
            </div>
            <div style={{ background: 'rgba(35,74,204,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Bengaluru Hub</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Electronic City • Whitefield • Outer Ring Road • Bellandur</span>
            </div>
            <div style={{ background: 'rgba(35,74,204,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Intercity Corridors</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Hyderabad ↔ Vijayawada • Bengaluru ↔ Mysore • Pune ↔ Mumbai</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
