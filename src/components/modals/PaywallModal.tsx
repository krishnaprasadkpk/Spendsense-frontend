'use client';

import { Icons } from '@/components/icons';

interface PaywallModalProps {
  onPay: () => void;
  onClose: () => void;
}

const FEATURES = [
  '6 personalized AI insights',
  'Spending personality analysis',
  'Anomaly & overspend detection',
  'Predictive spending forecast',
  'Full weekly AI reports',
  'Lifetime access — one-time',
];

export default function PaywallModal({ onPay, onClose }: PaywallModalProps) {
  return (
    <div className="overlay">
      <div className="pw-modal fade">
        <div className="pw-header">
          <div className="pw-icon"><Icons.Lock /></div>
          <div className="pw-title">Unlock AI Insights</div>
          <div className="pw-sub">
            Behavioral analysis, anomaly detection, and spending predictions — personalized to you.
          </div>
        </div>

        <div className="pw-feat-list">
          {FEATURES.map((f, i) => (
            <div key={i} className="pw-feat">
              <span style={{ color: 'var(--green)' }}><Icons.Check /></span>
              {f}
            </div>
          ))}
        </div>

        <div className="pw-price-row">
          <div className="pw-price">₹49</div>
          <div className="pw-price-note">one-time · no subscription</div>
        </div>

        <button
          className="btn btn-amber btn-lg"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={onPay}
        >
          Pay with Stripe
        </button>
        <button
          className="btn"
          style={{ width: '100%', justifyContent: 'center', marginTop: 7, color: 'var(--tx3)', fontSize: 12 }}
          onClick={onClose}
        >
          Cancel
        </button>
        <div className="pw-stripe">🔒 Stripe · Encrypted · Instant access</div>
      </div>
    </div>
  );
}
