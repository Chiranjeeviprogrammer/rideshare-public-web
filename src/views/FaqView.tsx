import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle, MessageSquare } from 'lucide-react';
import { publicApi } from '../api';

export const FaqView: React.FC<{ onNavigate: (view: string) => void }> = ({ onNavigate }) => {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true });

  useEffect(() => {
    setLoading(true);
    publicApi.getFaqs()
      .then(res => {
        if (Array.isArray(res)) {
          setFaqs(res);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'Booking', 'Verification', 'Payments', 'Safety', 'Support'];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = !search || 
      faq.question.toLowerCase().includes(search.toLowerCase()) || 
      faq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleIndex = (index: number) => {
    setOpenIndices(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="faq-view section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-tag">Frequently Asked Questions</div>
          <h1 className="section-heading">How Can We Help You?</h1>
          <p className="section-desc">
            Find answers to common questions about booking carpools, driver verification, commission rules, and passenger safety.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ maxWidth: '680px', margin: '0 auto 36px', position: 'relative' }}>
          <Search size={20} color="var(--text-dim)" style={{ position: 'absolute', left: '16px', top: '16px' }} />
          <input 
            type="text" 
            className="form-input" 
            style={{ paddingLeft: '48px', height: '52px', fontSize: '1.05rem' }}
            placeholder="Search keywords: 'commission', 'licence', 'cancellation'..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion list */}
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              <p>Loading questions from database...</p>
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '14px' }}>
              <HelpCircle size={36} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
              <p>{search ? `No questions found matching "${search}".` : 'No FAQs published yet.'}</p>
              {search && (
                <button 
                  type="button" 
                  className="btn btn-outline btn-sm" 
                  style={{ marginTop: '14px' }}
                  onClick={() => { setSearch(''); setActiveCategory('All'); }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = !!openIndices[idx];
              return (
                <div key={idx} className="faq-item">
                  <button 
                    type="button" 
                    className="faq-header"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>{faq.category || 'General'}</span>
                      {faq.question}
                    </span>
                    {isOpen ? <ChevronUp size={20} color="var(--accent-cyan)" /> : <ChevronDown size={20} color="var(--text-dim)" />}
                  </button>
                  {isOpen && (
                    <div className="faq-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still have questions */}
        <div className="card-glass" style={{ maxWidth: '680px', margin: '56px auto 0', textAlign: 'center', padding: '32px' }}>
          <MessageSquare size={32} color="var(--accent-cyan)" style={{ marginBottom: '12px' }} />
          <h3>Still have questions?</h3>
          <p style={{ marginTop: '8px', marginBottom: '20px' }}>
            Our operations team is available to help resolve your question or account request.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('contact')}>
            Open a Support Ticket
          </button>
        </div>
      </div>
    </div>
  );
};
