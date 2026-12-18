# College Placement Dashboard (week-03)

A React + Vite dashboard for tracking campus placement applications, with three routes (Overview, Applications, Profile) and a not-found screen.

## Run it

```bash
npm install
npm run dev        # development server
npm test           # 7 tests (Vitest + Testing Library)
npm run build      # production build into dist/
npm run preview    # serve dist/ locally (http://localhost:4173)
```

Screenshots: `npm i -D playwright && npx playwright install chromium && npm run build && npm run screenshots` writes `screenshots/{overview,applications,profile,not-found}.png`.

**Dependencies:** react, react-dom, react-router-dom; dev: vite, @vitejs/plugin-react, vitest, jsdom, @testing-library/*.

## Structure

```
src/
  App.jsx                 owns state, defines routes
  lib/applications.js     seed data, statuses, pure immutable helpers
  components/             Layout, ApplicationForm, ApplicationItem, ApplicationList, StatusFilter
  pages/                  Overview, Applications, Profile, NotFound
  test/                   app.test.jsx, history.test.jsx
```

## Where state lives, and why

- `applications` and `filter` are owned by `App`. Three routes read the same list, so the state sits above the router. The filter also survives route changes, because pages unmount but `App` does not.
- Total, per-status and selected counts are **derived on every render** from `applications` (`countByStatus`, `filterApplications`). No parallel counters exist, so they cannot drift out of sync.
- The add-form draft (company, role, status, error) is local to `ApplicationForm`; nothing else needs it.
- All updates use immutable replacement (`map`, spread, `filter`), never mutation.
- Each application has a stable `id` (UUID for new ones, `app-N` for seeds) used as the React `key`. Duplicate company names are allowed and told apart by id.
- Persistence: the applications list is saved to `localStorage` (key `placement.applications`). It holds only non-sensitive sample data. The filter is not persisted.

## Route fallback (important for deployment)

This is a single-page app using `BrowserRouter`, so `/profile` only exists in the browser. On direct load or refresh, the host must serve `index.html` for unknown paths:

- **Vite dev / `vite preview`:** already does this.
- **Netlify / Cloudflare Pages:** `public/_redirects` is included (`/* /index.html 200`).
- **Vercel:** `vercel.json` rewrite is included.
- **GitHub Pages:** no rewrites. Use `HashRouter`, or copy `dist/index.html` to `dist/404.html` after building. For a project site, build with `vite build --base=/<repo-name>/`; `main.jsx` already uses `import.meta.env.BASE_URL` as the router basename.

Unknown URLs inside the app render `NotFound` via the `*` route. `logs/route-fallback-check.txt` shows `vite preview` returning 200 for real and unknown paths.

## Verification

| Requirement | Test |
|---|---|
| 3 routes + not-found | `routes` test |
| Back / forward | `history.test.jsx` (Overview → Applications → Profile, back twice, forward once) |
| Empty / whitespace input rejected | `rejects empty input and adds nothing` |
| Duplicate company, distinct IDs | `allows duplicate company names with distinct IDs` |
| Status updates across routes, derived counts | `keeps status updates and derived counts in sync` |
| Filter and form work after route change | `keeps the filter after navigating away and back` |
| Immutability | `returns new arrays and objects` |

Logs: `logs/test-output.txt` (7/7 passing), `logs/build-output.txt`.

## Observations

1. Lifting state to `App` is what makes the filter survive navigation; page-local state would reset on every route change.
2. Deriving counts removed the whole class of "total says 5 but the list shows 6" bugs.
3. Deep links break on static hosts without a fallback rule, hence the section above.

## Limitations

- No backend; data is per-browser (`localStorage`).
- Tests run in jsdom, so back/forward is verified against router history; check once by hand in a real browser too.
- Profile is static sample content.
