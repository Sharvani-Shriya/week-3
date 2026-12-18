import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>That address does not match any page in this dashboard.</p>
      <Link to="/">Go to Overview</Link>
    </section>
  );
}
