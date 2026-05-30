import BarChart from '@/components/charts/BarChart';
import DonutChart from '@/components/charts/DonutChart';
import { Icons } from '@/components/icons';
import { CATS, WEEKLY } from '@/lib/data';

const REPORT_KPIS = [
  { l: 'Top Category',    v: 'Food',   s: '₹1,170 · 28%'         },
  { l: 'Transactions',    v: '14',     s: '↑ 3 vs last week'      },
  { l: 'Avg per Day',     v: '₹590',   s: 'vs ₹502 prev wk'       },
  { l: 'Biggest Expense', v: 'Amazon', s: '₹1,499 on Mar 24'      },
  { l: 'Days with Spend', v: '6/7',    s: 'No spend on Thursday'  },
  { l: 'Savings Rate',    v: '67%',    s: '↓ 5pp vs last week'    },
];

export default function ReportPage() {
  return (
    <div className="fade">
      <div className="page-head">
        <div className="page-h1">Weekly Report</div>
        <div className="page-h1-sub">Week 12 · Mar 22–28, 2026</div>
      </div>

      <div className="report-banner">
        <div>
          <div className="report-wk-lbl">Week 12 / Mar 22–28</div>
          <div className="report-total">₹4,130</div>
          <div className="report-delta">↑ ₹620 more than last week</div>
        </div>
        <button className="btn btn-ghost"><Icons.Refresh /> Export</button>
      </div>

      <div className="report-kpi-grid">
        {REPORT_KPIS.map((k, i) => (
          <div key={i} className="report-kpi">
            <div className="report-kpi-lbl">{k.l}</div>
            <div className="report-kpi-val">{k.v}</div>
            <div className="report-kpi-sub">{k.s}</div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-head"><span className="card-title">Daily Spend Pattern</span></div>
          <div className="card-body"><BarChart data={WEEKLY} /></div>
        </div>
        <div className="card">
          <div className="card-head"><span className="card-title">Category Breakdown</span></div>
          <div className="card-body">
            <div className="donut-wrap">
              <DonutChart data={CATS} />
              <div className="cat-legend">
                {CATS.slice(0, 4).map((c) => (
                  <div key={c.name} className="cat-row">
                    <div className="cat-pip" style={{ background: c.color }} />
                    {c.name}
                    <span className="cat-pct">{c.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-pad">
        <div className="card-title" style={{ marginBottom: 9 }}>AI Summary</div>
        <p style={{ fontSize: 12.5, color: 'var(--tx2)', lineHeight: 1.75 }}>
          This week you spent{' '}
          <strong style={{ color: 'var(--tx1)', fontWeight: 600 }}>₹4,130</strong> across 14
          transactions —{' '}
          <strong style={{ color: 'var(--red)' }}>₹620 above</strong> your 4-week average of
          ₹3,510. The variance is driven primarily by a single Amazon order (₹1,499). Food spend at
          ₹1,170 is consistent with prior weeks. Friday remains peak spend day. Suggested action:
          set a{' '}
          <strong style={{ color: 'var(--amber)', fontWeight: 500 }}>₹600 weekday cap</strong> to
          bring monthly totals under ₹15,000.
        </p>
      </div>
    </div>
  );
}
