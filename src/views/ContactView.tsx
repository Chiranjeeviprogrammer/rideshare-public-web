import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { publicApi } from '../api';

export const ContactView: React.FC = () => {
  const [settings, setSettings] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'GENERAL_INQUIRY',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    publicApi.getSettings()
      .then(res => {
        if (res) setSettings(res.settings || res);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedTicket(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields (Name, Email, Subject, and Message).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await publicApi.submitContact(formData);
      setSubmittedTicket(res.ticket || res);
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'GENERAL_INQUIRY',
        subject: '',
        message: ''
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit contact request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-view section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-tag">Direct Operations Support</div>
          <h1 className="section-heading">Contact the RideShare Support Team</h1>
          <p className="section-desc">
            Have a question about a booking, driver verification, or lost item? Our dedicated customer team is available to assist you.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          {/* Contact Details & SLA */}
          <div>
            <div className="card-glass" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '20px' }}>Official Support Channels</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(35, 74, 204, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={20} color="var(--accent-cyan)" />
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.95rem' }}>Email Inquiries</strong>
                    <a href={`mailto:${settings?.supportEmail || 'support@rideshare.com'}`} style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>
                      {settings?.supportEmail || 'support@rideshare.com'}
                    </a>
                    <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>Expected response time: within 2 hours</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} color="var(--success)" />
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.95rem' }}>Hotline / Emergency Support</strong>
                    <a href={`tel:${settings?.supportPhone || '+91 98765 43210'}`} style={{ color: '#10b981', fontSize: '0.9rem' }}>
                      {settings?.supportPhone || '+91 98765 43210'}
                    </a>
                    <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>Operating hours: 06:00 AM – 11:00 PM IST</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={20} color="#f59e0b" />
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.95rem' }}>Registered Operations Office</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '2px' }}>
                      {settings?.officeAddress || 'Cyber City, HITEC City, Hyderabad, TG 500081'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-glass" style={{ background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Clock size={18} color="var(--accent-cyan)" />
                <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Service Level Agreement (SLA)</h4>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: '1.6' }}>
                Critical trip and payment issues are prioritized and reviewed by on-duty administrators within 60 minutes. General feedback and partnership inquiries receive replies within 24 business hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="card-glass">
            <h3 style={{ marginBottom: '8px' }}>Send Us a Message</h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>
              Submissions automatically generate a trackable support ticket in our admin portal.
            </p>

            {submittedTicket && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#10b981', fontWeight: 700, marginBottom: '6px' }}>
                  <CheckCircle size={20} /> Inquiry Successfully Dispatched!
                </div>
                <p style={{ color: 'var(--text-main)', fontSize: '0.92rem' }}>
                  Your support ticket reference is <strong style={{ color: 'var(--accent-cyan)' }}>{submittedTicket.ticketNumber}</strong>.
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Our support desk has received your details and will get in touch shortly.
                </p>
              </div>
            )}

            {errorMsg && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444' }}>
                <AlertCircle size={20} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Jane Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    placeholder="jane@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Phone (Optional)</label>
                  <input 
                    type="tel" 
                    className="form-input" 
                    placeholder="+91 9876543210" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select 
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="GENERAL_INQUIRY">General Inquiry</option>
                    <option value="DRIVER_ONBOARDING">Driver Onboarding & Verification</option>
                    <option value="BOOKING_PAYMENT">Booking & Payment Issue</option>
                    <option value="SAFETY_COMPLAINT">Safety & Report User</option>
                    <option value="PARTNERSHIP">Corporate Partnership</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Summary of your question or issue" 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea 
                  className="form-textarea" 
                  rows={4}
                  placeholder="Describe your inquiry with relevant booking IDs or details..." 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Submitting to Help Desk...' : (
                  <>
                    <Send size={18} /> Submit Ticket
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
