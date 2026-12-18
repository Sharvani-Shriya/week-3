import ApplicationForm from '../components/ApplicationForm';
import ApplicationList from '../components/ApplicationList';
import StatusFilter from '../components/StatusFilter';

export default function Applications({
  applications, visible, filter, onFilterChange, onAdd, onStatusChange, onRemove,
}) {
  return (
    <section>
      <h2>Applications</h2>
      <ApplicationForm onAdd={onAdd} />
      <div className="toolbar">
        <StatusFilter value={filter} onChange={onFilterChange} />
        <p aria-live="polite">
          Showing <span data-testid="selected-count">{visible.length}</span> of{' '}
          <span data-testid="total-count">{applications.length}</span>
        </p>
      </div>
      <ApplicationList applications={visible} onStatusChange={onStatusChange} onRemove={onRemove} />
    </section>
  );
}
