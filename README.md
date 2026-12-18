# College Placement Dashboard (week-03)

A React + Vite dashboard for tracking campus placement applications. It has three routes (Overview, Applications, Profile) and a not-found screen.

## Run it

```bash
npm install
npm run dev        # development server
npm test           # 7 tests (Vitest + Testing Library)
npm run build      # production build into dist/
npm run preview    # serve dist/ locally at http://localhost:4173
```

Screenshots are generated with Playwright. In Windows PowerShell 5, run each command on its own line:

```bash
npm i -D playwright
npx playwright install chromium
npm run build
npm run screenshots
```

**Dependencies:** react, react-dom, react-router-dom. Dev: vite, @vitejs/plugin-react, vitest, jsdom, @testing-library/react, @testing-library/user-event, @testing-library/jest-dom, playwright.

## Project structure

```
src/
  App.jsx                 owns state, defines routes
  lib/applications.js     seed data, statuses, pure immutable helpers
  components/             Layout, ApplicationForm, ApplicationItem,
                          ApplicationList, StatusFilter
  pages/                  Overview, Applications, Profile, NotFound
  test/                   app.test.jsx, history.test.jsx
```

## Where state lives, and why

- `applications` and `filter` are owned by `App`. Three routes read the same list, so the state sits above the router. The filter also survives route changes, because pages unmount but `App` does not.
- Total, per-status and selected counts are **derived on every render** from `applications` (`countByStatus`, `filterApplications`). No parallel counters exist, so they cannot drift out of sync.
- The add-form draft (company, role, status, error message) is local to `ApplicationForm`. Nothing else needs it.
- All updates use immutable replacement (`map`, spread, `filter`), never mutation.
- Each application has a stable `id` (UUID for new ones, `app-N` for seeds), used as the React `key`. Duplicate company names are allowed and told apart by id.
- Persistence: the applications list is saved to `localStorage` under `placement.applications`. It holds only non-sensitive sample data. The filter is not persisted.

## Route fallback

This is a single-page app using `BrowserRouter`, so a path like `/profile` only exists in the browser. On direct load or refresh, the host must serve `index.html` for unknown paths:

- **Vite dev and `vite preview`:** already do this.
- **Netlify / Cloudflare Pages:** `public/_redirects` is included (`/* /index.html 200`).
- **Vercel:** the `vercel.json` rewrite is included.
- **GitHub Pages:** no rewrites available. Use `HashRouter`, or copy `dist/index.html` to `dist/404.html` after building. For a project site, build with `vite build --base=/<repo-name>/`. `main.jsx` already uses `import.meta.env.BASE_URL` as the router basename.

Unknown URLs inside the app render the `NotFound` page through the `*` route. `logs/route-fallback-check.txt` shows `vite preview` returning 200 for real and unknown paths.

## Screenshots

- [Overview (`/`)](https://github.com/Sharvani-Shriya/week-3/blob/main/week-03/placement-dashboard/screenshots/overview.png)
- [Applications (`/applications`)](https://github.com/Sharvani-Shriya/week-3/blob/main/week-03/placement-dashboard/screenshots/applications.png)
- [Profile (`/profile`)](https://github.com/Sharvani-Shriya/week-3/blob/main/week-03/placement-dashboard/screenshots/profile.png)
- [Not found (any other path)](https://github.com/Sharvani-Shriya/week-3/blob/main/week-03/placement-dashboard/screenshots/not-found.png)

## Verification

| Requirement | Test |
|---|---|
| 3 routes + not-found | `routes` test |
| Back / forward navigation | `history.test.jsx` (Overview → Applications → Profile, back twice, forward once) |
| Empty or whitespace input rejected | `rejects empty input and adds nothing` |
| Duplicate company names, distinct IDs | `allows duplicate company names with distinct IDs` |
| Status updates across routes, derived counts | `keeps status updates and derived counts in sync across routes` |
| Filter and form work after route change | `keeps the filter after navigating away and back, and the form still works` |
| Immutable updates | `returns new arrays and objects instead of mutating` |

Recorded output is in `logs/test-output.txt` (7 of 7 passing) and `logs/build-output.txt` (production build succeeds). The GitHub Actions workflow in `.github/workflows/ci.yml` runs the tests, the production build and the screenshot script on every push. Its results are on this repository's **Actions** tab.

## Observations

1. Lifting state to `App` is what makes the filter survive navigation. Page-local state would reset on every route change.
2. Deriving counts removed the whole class of "total says 5 but the list shows 6" bugs.
3. Deep links break on static hosts without a fallback rule, which is why the fallback section exists.

## Limitations

- There is no backend. Data is stored per browser in `localStorage`.
- Unit tests run in jsdom, so back/forward is verified against router history rather than in a real browser.
- The Profile page is static sample content.
- Local builds on the author's Windows machine were blocked by an Application Control policy, so the tests, production build and screenshots were run in GitHub Actions.
