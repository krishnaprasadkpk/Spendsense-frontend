'use client';

import { useState } from 'react';
import TransactionRow from '@/components/transactions/TransactionRow';
import { TXS } from '@/lib/data';

const CATEGORIES = ['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Others', 'Income'];

export default function TransactionsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const rows =
    activeFilter === 'All' ? TXS : TXS.filter((t) => t.category === activeFilter);

  return (
    <div className="fade">
      <div className="page-head">
        <div className="page-h1">Transactions</div>
        <div className="page-h1-sub">47 transactions · March 2026</div>
      </div>

      <div className="filter-row">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`fp${activeFilter === c ? ' on' : ''}`}
            onClick={() => setActiveFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="card">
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
              {rows.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
