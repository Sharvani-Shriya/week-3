import { useState } from 'react';
import { STATUSES, createApplication } from '../lib/applications';

export default function ApplicationForm({ onAdd }) {
  // Draft values are local UI state: only this form cares about them.
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const app = createApplication({ company, role, status });
    if (!app) {
      setError('Enter both a company name and a role before adding.');
      return;
    }
    onAdd(app);
    setCompany('');
    setRole('');
    setStatus('Applied');
    setError('');
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Company
        <input value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <label>
        Role
        <input value={role} onChange={(e) => setRole(e.target.value)} />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <button type="submit">Add application</button>
      {error && <p role="alert" className="error">{error}</p>}
    </form>
  );
}
