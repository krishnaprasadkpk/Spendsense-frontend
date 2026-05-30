'use client';

import { useApp } from '@/context/AppContext';
import { Icons } from '@/components/icons';

const FREE_FEATURES = [
  'Gmail sync & auto-parse',
  'Category breakdown',
  'Basic dashboard',
  'Spending personality',
  'Limited weekly summary',
];

const FREE_LOCKED = [
  'AI behavioral insights',
  'Anomaly detection',
  'Predictive analysis',
];

const PRO_FEATURES = [
  'Gmail sync & auto-parse',
  'Category breakdown',
  'Basic dashboard',
  'Spending personality',
  'Full weekly AI reports',
  'AI behavioral insights',
  'Anomaly detection',
  'Predictive spend analysis',
  'Lifetime access',
];

export default function UpgradePage() {
  const { hasPaid, setShowPaywall } = useApp();

  if (hasPaid) {
    return (
      <div className="fade">
        <div className="page-head"><div className="page-h1">Upgrade</div></div>
        <div className="card" style={{ maxWidth: 380 }}>
          <div className="success-state">
            <svg
              width="34" height="34" viewBox="0 0 34 34" fill="none"
              style={{ margin: '0 auto 12px', display: 'block' }}
            >
              <circle cx="17" cy="17" r="16" stroke="var(--green)" strokeWidth="1.4" />
              <path d="M10 17l5 5 9-9" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--tx1)', marginBottom: 5 }}>
              Insights Unlocked
            </div>
            <div style={{ fontSize: 12, color: 'var(--tx3)' }}>
              All AI features are active. Head to Insights to explore your analysis.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade">
      <div className="page-head">
        <div className="page-h1">Upgrade</div>
        <div className="page-h1-sub">One-time payment · No subscription · Lifetime access</div>
      </div>

      <div className="pricing-grid">
        {/* Free Plan */}
        <div className="pricing-card">
          <div className="pricing-name">Free</div>
          <div className="pricing-price" style={{ color: 'var(--tx2)' }}>
            ₹0 <span>forever</span>
          </div>
          <div className="pricing-div" />
          {FREE_FEATURES.map((f, i) => (
            <div key={i} className="pf">
              <span className="pf-icon" style={{ color: 'var(--green)' }}><Icons.Check /></span>
              {f}
            </div>
          ))}
          {FREE_LOCKED.map((f, i) => (
            <div key={i} className="pf dim">
              <span className="pf-icon"><Icons.X /></span>
              {f}
            </div>
          ))}
        </div>

        {/* Pro Plan */}
        <div className="pricing-card featured">
          <div className="pricing-badge">One-time</div>
          <div className="pricing-name">Insights Unlocked</div>
          <div className="pricing-price">₹49 <span>one-time</span></div>
          <div className="pricing-div" />
          {PRO_FEATURES.map((f, i) => (
            <div key={i} className="pf">
              <span className="pf-icon" style={{ color: 'var(--green)' }}><Icons.Check /></span>
              {f}
            </div>
          ))}
          <button className="btn btn-amber btn-lg pricing-cta" onClick={() => setShowPaywall(true)}>
            Pay ₹49 with Stripe
          </button>
          <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--tx3)', marginTop: 8, fontFamily: 'var(--mono)' }}>
            Secured by Stripe · Instant access
          </div>
        </div>
      </div>
    </div>
  );
}
