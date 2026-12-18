import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { INITIAL_APPLICATIONS, updateStatus, addApplication } from '../lib/applications';

const setup = (path = '/') => {
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  return user;
};
const go = (user, name) => user.click(screen.getByRole('link', { name }));

describe('routes', () => {
  it('renders three routes and a not-found screen', () => {
    setup('/');
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    cleanup(); setup('/applications');
    expect(screen.getByRole('heading', { name: 'Applications' })).toBeInTheDocument();
    cleanup(); setup('/profile');
    expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument();
    cleanup(); setup('/nope/missing');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});

describe('applications form', () => {
  it('rejects empty input and adds nothing', async () => {
    const user = setup('/applications');
    await user.click(screen.getByRole('button', { name: 'Add application' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Company'), '   ');
    await user.type(screen.getByLabelText('Role'), 'Dev');
    await user.click(screen.getByRole('button', { name: 'Add application' }));
    expect(screen.getByTestId('total-count')).toHaveTextContent(String(INITIAL_APPLICATIONS.length));
  });

  it('allows duplicate company names with distinct IDs', async () => {
    const user = setup('/applications');
    for (const role of ['Analyst', 'Tester']) {
      await user.type(screen.getByLabelText('Company'), 'TCS');
      await user.type(screen.getByLabelText('Role'), role);
      await user.click(screen.getByRole('button', { name: 'Add application' }));
    }
    expect(screen.getAllByText('TCS')).toHaveLength(4); // 2 seeded + 2 new
    expect(screen.getByTestId('total-count')).toHaveTextContent('7');
    const stored = JSON.parse(localStorage.getItem('placement.applications'));
    expect(new Set(stored.map((a) => a.id)).size).toBe(stored.length);
    expect(screen.getByLabelText('Company')).toHaveValue(''); // form resets
  });
});

describe('state across routes', () => {
  it('keeps status updates and derived counts in sync across routes', async () => {
    const user = setup('/applications');
    await user.selectOptions(screen.getByLabelText('Status for Infosys (Systems Engineer)'), 'Offer');
    await go(user, 'Overview');
    const offer = screen.getByText('Offer').closest('div');
    expect(within(offer).getByText('2')).toBeInTheDocument(); // Zoho + Infosys
    expect(screen.getByTestId('total')).toHaveTextContent('5');
  });

  it('keeps the filter after navigating away and back, and the form still works', async () => {
    const user = setup('/applications');
    await user.selectOptions(screen.getByLabelText('Show status'), 'Interview');
    expect(screen.getByTestId('selected-count')).toHaveTextContent('1');
    await go(user, 'Overview');
    expect(screen.getByTestId('selected')).toHaveTextContent('1');
    await go(user, 'Applications');
    expect(screen.getByLabelText('Show status')).toHaveValue('Interview');
    await user.type(screen.getByLabelText('Company'), 'Google');
    await user.type(screen.getByLabelText('Role'), 'SWE');
    await user.selectOptions(screen.getAllByLabelText('Status')[0], 'Interview');
    await user.click(screen.getByRole('button', { name: 'Add application' }));
    expect(screen.getByTestId('selected-count')).toHaveTextContent('2');
    expect(screen.getByTestId('total-count')).toHaveTextContent('6');
  });
});

describe('immutability', () => {
  it('returns new arrays and objects instead of mutating', () => {
    const before = INITIAL_APPLICATIONS;
    const updated = updateStatus(before, 'app-1', 'Offer');
    expect(updated).not.toBe(before);
    expect(updated[0]).not.toBe(before[0]);
    expect(before[0].status).toBe('Applied');
    expect(addApplication(before, { id: 'x' })).not.toBe(before);
    expect(before).toHaveLength(5);
  });
});
