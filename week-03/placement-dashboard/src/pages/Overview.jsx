import { Link } from 'react-router-dom';
import { STATUSES, countByStatus } from '../lib/applications';

export default function Overview({ applications, filter, selectedCount }) {
  const total = applications.length; // derived from the source list
  const byStatus = countByStatus(applications);
  return (
    <section>
      <h2>Overview</h2>
      <p className="lead">
        <span data-testid="total">{total}</span> applications in total.{' '}
        <span data-testid="selected">{selectedCount}</span> match the current filter ({filter}).
      </p>
      <dl className="stats">
        {STATUSES.map((s) => (
          <div key={s}>
            <dt>{s}</dt>
            <dd>{byStatus[s]}</dd>
          </div>
        ))}
      </dl>
      <Link to="/applications">Manage applications</Link>
    </section>
  );
}
