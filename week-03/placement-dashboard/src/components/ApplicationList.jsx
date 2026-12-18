import ApplicationItem from './ApplicationItem';

export default function ApplicationList({ applications, onStatusChange, onRemove }) {
  if (applications.length === 0) {
    return <p className="empty">No applications match this filter. Add one or change the status filter.</p>;
  }
  return (
    <ul className="list">
      {applications.map((a) => (
        <ApplicationItem key={a.id} application={a} onStatusChange={onStatusChange} onRemove={onRemove} />
      ))}
    </ul>
  );
}
