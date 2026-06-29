import { useState, useEffect } from 'react';
import { DEPARTMENTS } from '../utils/constants';

const EMPTY_FILTERS = { firstName: '', lastName: '', email: '', department: '' };

export default function FilterPopup({ isOpen, onClose, filters, onApply }) {
  const [draft, setDraft] = useState(filters || EMPTY_FILTERS);

  useEffect(() => {
    setDraft(filters || EMPTY_FILTERS);
  }, [filters, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field, value) => setDraft((prev) => ({ ...prev, [field]: value }));

  const handleReset = () => {
    setDraft(EMPTY_FILTERS);
    onApply(EMPTY_FILTERS);
  };

  return (
    <div className="popover-backdrop" onClick={onClose}>
      <div className="popover" onClick={(e) => e.stopPropagation()}>
        <div className="popover__header">
          <h3>Filter users</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close filters">×</button>
        </div>

        <label className="field">
          <span>First name</span>
          <input
            value={draft.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
          />
        </label>

        <label className="field">
          <span>Last name</span>
          <input
            value={draft.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input value={draft.email} onChange={(e) => handleChange('email', e.target.value)} />
        </label>

        <label className="field">
          <span>Department</span>
          <select
            value={draft.department}
            onChange={(e) => handleChange('department', e.target.value)}
          >
            <option value="">All departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </label>

        <div className="popover__actions">
          <button className="btn btn--ghost" onClick={handleReset}>
            Reset
          </button>
          <button
            className="btn btn--primary"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            Apply filters
          </button>
        </div>
      </div>
    </div>
  );
}
