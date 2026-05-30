import type { Transaction } from '@/types';
import Badge from '@/components/ui/Badge';

interface TransactionRowProps {
  tx: Transaction;
}

export default function TransactionRow({ tx }: TransactionRowProps) {
  return (
    <tr>
      <td>
        <div className="tx-mc">
          <div className="tx-ico" style={{ background: tx.bg }}>{tx.emoji}</div>
          <span className="tx-name">{tx.merchant}</span>
        </div>
      </td>
      <td><Badge cat={tx.category} /></td>
      <td style={{ fontFamily: 'var(--mono)', fontSize: 11 }}>{tx.date}</td>
      <td><span className="tx-src-tag">{tx.src}</span></td>
      <td style={{ textAlign: 'right' }}>
        <span className={tx.amount < 0 ? 'amt-d' : 'amt-c'}>
          {tx.amount < 0
            ? `−₹${Math.abs(tx.amount).toLocaleString('en-IN')}`
            : `+₹${tx.amount.toLocaleString('en-IN')}`}
        </span>
      </td>
    </tr>
  );
}
