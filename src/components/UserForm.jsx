import { useState, useEffect } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import { validateUserForm, hasErrors } from '../utils/validators';

const EMPTY_USER = { firstName: '', lastName: '', email: '', department: DEPARTMENTS[0] };

export default function UserForm({ isOpen, mode, initialUser, onClose, onSubmit }) {
  const [formData, setFormData] = useState(EMPTY_USER);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialUser || EMPTY_USER);
      setErrors({});
    }
  }, [isOpen, initialUser]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateUserForm(formData);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    await onSubmit(formData);
    setSubmitting(false);
  };

  return (
    <div className="popover-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="popover__header">
          <h3>{mode === 'edit' ? 'Edit user' : 'Add user'}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close form">
            ×
          </button>
        </div>

        <label className="field">
          <span>First name</span>
          <input
            value={formData.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            autoFocus
          />
          {errors.firstName && <small className="field-error">{errors.firstName}</small>}
        </label>

        <label className="field">
          <span>Last name</span>
          <input
            value={formData.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
          {errors.lastName && <small className="field-error">{errors.lastName}</small>}
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>

        <label className="field">
          <span>Department</span>
          <select
            value={formData.department}
            onChange={(e) => handleChange('department', e.target.value)}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <small className="field-error">{errors.department}</small>}
        </label>

        <div className="popover__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Saving…' : mode === 'edit' ? 'Save changes' : 'Add user'}
          </button>
        </div>
      </form>
    </div>
  );
}
