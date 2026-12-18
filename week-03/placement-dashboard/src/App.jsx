import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Applications from './pages/Applications';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import {
  addApplication, filterApplications, loadApplications, removeApplication, updateStatus,
} from './lib/applications';

/**
 * State ownership: App owns `applications` (the single source of truth) and `filter`.
 * They live here, above the router, so every route sees the same data and the
 * filter survives navigation. Totals and selected counts are derived on render.
 * The add-form draft stays local to ApplicationForm because no other view needs it.
 */
export default function App() {
  const [applications, setApplications] = useState(() => loadApplications());
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    try { localStorage.setItem('placement.applications', JSON.stringify(applications)); } catch { /* ignore */ }
  }, [applications]);

  const visible = filterApplications(applications, filter);

  const handlers = {
    onAdd: (app) => setApplications((prev) => addApplication(prev, app)),
    onStatusChange: (id, status) => setApplications((prev) => updateStatus(prev, id, status)),
    onRemove: (id) => setApplications((prev) => removeApplication(prev, id)),
  };

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview applications={applications} filter={filter} selectedCount={visible.length} />} />
        <Route
          path="applications"
          element={<Applications applications={applications} visible={visible} filter={filter} onFilterChange={setFilter} {...handlers} />}
        />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
