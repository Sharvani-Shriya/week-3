// Usage: npm run build && npm run screenshots
// One-time setup: npm i -D playwright && npx playwright install chromium
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const server = spawn('npx', ['vite', 'preview', '--port', '4173'], { stdio: 'ignore', shell: true });
await new Promise((r) => setTimeout(r, 2500));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
const routes = { overview: '/', applications: '/applications', profile: '/profile', 'not-found': '/no-such-page' };
for (const [name, path] of Object.entries(routes)) {
  await page.goto(`http://localhost:4173${path}`);
  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
}
await browser.close();
server.kill();
