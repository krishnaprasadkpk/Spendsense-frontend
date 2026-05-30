'use client';

import { Icons } from '@/components/icons';

interface AddExpenseModalProps {
  onClose: () => void;
}

export default function AddExpenseModal({ onClose }: AddExpenseModalProps) {
  return (
    <div className="overlay">
      <div className="modal fade">
        <div className="modal-head">
          <div className="modal-title">Add Expense</div>
          <button className="modal-close" onClick={onClose}><Icons.X /></button>
        </div>

        <div className="form-field">
          <label className="form-label">Merchant</label>
          <input className="form-input" placeholder="e.g. Café Coffee Day" />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Amount (₹)</label>
            <input className="form-input" type="number" placeholder="0" />
          </div>
          <div className="form-field">
            <label className="form-label">Type</label>
            <select className="form-input">
              <option>Debit</option>
              <option>Credit</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Category</label>
            <select className="form-input">
              {['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Others'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Date</label>
            <input className="form-input" type="date" defaultValue="2026-03-28" />
          </div>
        </div>

        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-solid" onClick={onClose}>Add</button>
        </div>
      </div>
    </div>
  );
}
