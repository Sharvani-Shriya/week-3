import { STATUSES } from '../lib/applications';

export default function ApplicationItem({ application, onStatusChange, onRemove }) {
  const { id, company, role, status } = application;
  return (
    <li className="item">
      <div>
        <strong>{company}</strong>
        <span className="role">{role}</span>
      </div>
      <select
        aria-label={`Status for ${company} (${role})`}
        value={status}
        onChange={(e) => onStatusChange(id, e.target.value)}
        className={`pill pill-${status.toLowerCase()}`}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <button type="button" className="ghost" onClick={() => onRemove(id)} aria-label={`Remove ${company} (${role})`}>
        Remove
      </button>
    </li>
  );
}
