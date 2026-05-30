import DonutChart from '@/components/charts/DonutChart';
import BarChart from '@/components/charts/BarChart';
import TransactionRow from '@/components/transactions/TransactionRow';
import { Icons } from '@/components/icons';
import { TXS, CATS, WEEKLY } from '@/lib/data';

const KPI_ITEMS = [
  { label: 'Total Spend',   val: '₹14,140', delta: '+12% vs last month', dir: 'dn'  },
  { label: 'Transactions',  val: '47',       delta: '+8 this week',       dir: 'up'  },
  { label: 'Top Category',  val: 'Food',     delta: '₹4,820 · 34%',      dir: 'neu' },
  { label: 'Net Saved',     val: '₹15,860',  delta: '−6% vs target',     dir: 'dn'  },
] as const;

export default function DashboardPage() {
  return (
    <div className="fade">
      <div className="page-head">
        <div className="page-h1">Overview</div>
        <div className="page-h1-sub">March 2026 · 47 transactions synced</div>
      </div>

      <div className="conn-banner">
        <div className="conn-dot" />
        <div className="conn-text">
          <strong>Gmail connected</strong> — 142 transaction emails parsed · GPay, PhonePe, HDFC, ICICI
        </div>
        <span className="tx-src-tag">Auto-sync on</span>
      </div>

      <div className="kpi-grid">
        {KPI_ITEMS.map((k, i) => (
          <div key={i} className="kpi">
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-val">{k.val}</div>
            <div className={`kpi-delta delta-${k.dir}`}>
              {k.dir === 'up' && <Icons.TrendUp />}
              {k.dir === 'dn' && <Icons.TrendDown />}
              {k.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-head"><span className="card-title">Spend by Category</span></div>
          <div className="card-body">
            <div className="donut-wrap">
              <DonutChart data={CATS} />
              <div className="cat-legend">
                {CATS.map((c) => (
                  <div key={c.name} className="cat-row">
                    <div className="cat-pip" style={{ background: c.color }} />
                    <span>{c.name}</span>
                    <span className="cat-pct">{c.pct}%</span>
                    <span className="cat-amt">₹{c.amt.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><span className="card-title">Daily Spend · This Week</span></div>
          <div className="card-body">
            <BarChart data={WEEKLY} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9 }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--tx3)' }}>Mon</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--tx3)' }}>Sun</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">Recent Transactions</span>
          <button className="btn btn-ghost" style={{ fontSize: 11, padding: '2px 8px', gap: 4 }}>
            All <Icons.ChevRight />
          </button>
        </div>
        <div style={{ height: 8 }} />
        <div className="divider" />
        <div style={{ overflowX: 'auto' }}>
          <table className="tx-table">
            <thead>
              <tr>
                <th>Merchant</th>
                <th>Category</th>
                <th>Date</th>
                <th>Source</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {TXS.slice(0, 6).map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
