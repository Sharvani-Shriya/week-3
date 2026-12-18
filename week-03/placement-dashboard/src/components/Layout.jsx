import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="shell">
      <header className="top">
        <h1>Placement tracker</h1>
        <nav aria-label="Main">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
