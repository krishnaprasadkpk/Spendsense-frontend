'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Icons } from '@/components/icons';
import { useApp } from '@/context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Overview',       href: '/dashboard',    Icon: Icons.Dashboard    },
  { id: 'transactions', label: 'Transactions',   href: '/transactions', Icon: Icons.Transactions },
  { id: 'insights',     label: 'AI Insights',    href: '/insights',     Icon: Icons.Insights, pill: 'PRO' },
  { id: 'report',       label: 'Weekly Report',  href: '/report',       Icon: Icons.Report       },
  { id: 'upgrade',      label: 'Upgrade',        href: '/upgrade',      Icon: Icons.Upgrade      },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { hasPaid } = useApp();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-top">
        <div className="brand">
          <div className="brand-icon"><Icons.LogoMark /></div>
          <div>
            <div className="brand-name">SpendSense</div>
            <div className="brand-sub">AI Finance</div>
          </div>
        </div>
      </div>

      <div className="nav-body">
        {NAV_ITEMS.map((n) => (
          <div
            key={n.id}
            className={`nav-link${pathname.endsWith(n.id) ? ' active' : ''}`}
            onClick={() => router.push(n.href)}
          >
            <n.Icon />
            {n.label}
            {n.pill && !hasPaid && <span className="nav-pill">{n.pill}</span>}
          </div>
        ))}
      </div>

      <div className="nav-foot" style={{ position: 'relative' }}>
        <div 
          className="user-row" 
          onClick={() => setShowDropdown(!showDropdown)} 
          style={{ cursor: 'pointer' }}
        >
          <div className="u-av">KP</div>
          <div>
            <div className="u-name">Krishnaprasad</div>
            <div className="u-plan">{hasPaid ? 'Insights plan' : 'Free plan'}</div>
          </div>
        </div>
        
        {showDropdown && (
          <div style={{
            position: 'absolute',
            bottom: '100%',
            left: '16px',
            right: '16px',
            background: 'var(--s1)',
            border: '1px solid var(--b2)',
            borderRadius: 'var(--rad-m)',
            padding: '6px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            marginBottom: '8px',
            zIndex: 50
          }}>
            <div 
              onClick={() => router.push('/login')} 
              style={{
                padding: '8px 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                borderRadius: 'var(--rad-s)',
                color: 'var(--tx2)',
                fontSize: '13px',
                fontWeight: 400,
                transition: 'background-color 0.15s, color 0.15s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--s3)';
                e.currentTarget.style.color = 'var(--tx1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--tx2)';
              }}
            >
              <Icons.LogOut />
              Logout
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
