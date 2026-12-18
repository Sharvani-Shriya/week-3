import { STATUSES } from '../lib/applications';

export default function StatusFilter({ value, onChange }) {
  return (
    <label className="filter">
      Show status
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="All">All</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </label>
  );
}
