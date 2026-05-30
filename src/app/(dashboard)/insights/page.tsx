'use client';

import { useApp } from '@/context/AppContext';
import { Icons } from '@/components/icons';
import { INSIGHTS } from '@/lib/data';

const SCORES = [
  { n: 'Impulse Score', v: 38, c: 'var(--amber)' },
  { n: 'Savings Rate',  v: 72, c: 'var(--green)' },
  { n: 'Consistency',   v: 64, c: 'var(--blue)'  },
];

export default function InsightsPage() {
  const { hasPaid, setShowPaywall } = useApp();

  return (
    <div className="fade">
      <div className="page-head">
        <div className="page-h1">AI Insights</div>
        <div className="page-h1-sub">Powered by Gemini · Updated 2 hours ago</div>
      </div>

      {/* Spending Personality */}
      <div className="persona-card">
        <div className="persona-icon">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 2l2.2 4.5 5 .7-3.6 3.5.85 4.95L10 13.4l-4.45 2.35.85-4.95L2.8 7.2l5-.7L10 2z"
              stroke="var(--amber)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--tx3)', marginBottom: 4, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            Spending Personality
          </div>
          <div className="persona-type">Balanced Spender</div>
          <div className="persona-sub">
            Healthy income-expense ratio overall. Primary risk: impulse food orders on weekends — roughly 40% of total food spend.
          </div>
          <div className="score-list">
            {SCORES.map((s) => (
              <div key={s.n} className="score-row">
                <div className="score-name">{s.n}</div>
                <div className="score-track">
                  <div className="score-fill" style={{ width: `${s.v}%`, background: s.c }} />
                </div>
                <div className="score-num">{s.v}/100</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insight Cards — locked or unlocked */}
      {hasPaid ? (
        <div className="ins-grid">
          {INSIGHTS.map((ins, i) => (
            <div key={i} className="ins-card">
              <div className="ins-tag">
                <div className="ins-dot" style={{ background: ins.tc }} />
                {ins.tag}
              </div>
              <div className="ins-title">{ins.title}</div>
              <div className="ins-body">{ins.body}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="locked-wrap">
          <div className="ins-grid lock-fog">
            {INSIGHTS.map((ins, i) => (
              <div key={i} className="ins-card">
                <div className="ins-tag">
                  <div className="ins-dot" style={{ background: ins.tc }} />
                  {ins.tag}
                </div>
                <div className="ins-title">{ins.title}</div>
                <div className="ins-body">{ins.body}</div>
              </div>
            ))}
          </div>
          <div className="lock-overlay">
            <div className="lock-panel">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                <Icons.Lock />
              </div>
              <div className="lock-panel-title">AI Insights — Locked</div>
              <div className="lock-panel-sub">Unlock full behavioral analysis for a one-time payment</div>
              <button className="btn btn-amber btn-lg" onClick={() => setShowPaywall(true)}>
                Unlock for ₹49
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
