export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export const INITIAL_APPLICATIONS = [
  { id: 'app-1', company: 'Infosys', role: 'Systems Engineer', status: 'Applied' },
  { id: 'app-2', company: 'TCS', role: 'Digital Analyst', status: 'Interview' },
  { id: 'app-3', company: 'Zoho', role: 'Member Technical Staff', status: 'Offer' },
  { id: 'app-4', company: 'Wipro', role: 'Project Engineer', status: 'Rejected' },
  { id: 'app-5', company: 'TCS', role: 'Ninja Developer', status: 'Applied' },
];

let counter = 0;
export function makeId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  counter += 1;
  return `app-${Date.now()}-${counter}`;
}

// Returns null if input is invalid, otherwise the new record.
export function createApplication({ company, role, status }) {
  const c = company.trim();
  const r = role.trim();
  if (!c || !r || !STATUSES.includes(status)) return null;
  return { id: makeId(), company: c, role: r, status };
}

// Immutable helpers: always return new arrays/objects.
export const addApplication = (list, app) => [...list, app];

export const updateStatus = (list, id, status) =>
  list.map((a) => (a.id === id ? { ...a, status } : a));

export const removeApplication = (list, id) => list.filter((a) => a.id !== id);

// Derived data: never stored in state.
export const filterApplications = (list, filter) =>
  filter === 'All' ? list : list.filter((a) => a.status === filter);

export const countByStatus = (list) =>
  STATUSES.reduce((acc, s) => ({ ...acc, [s]: list.filter((a) => a.status === s).length }), {});

export function loadApplications(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem('placement.applications');
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.every((a) => a && a.id && a.company && STATUSES.includes(a.status))) {
      return parsed;
    }
  } catch { /* fall through to defaults */ }
  return INITIAL_APPLICATIONS;
}
