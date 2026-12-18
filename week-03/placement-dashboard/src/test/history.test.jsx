import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import App from '../App';

it('supports browser back and forward navigation', async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter([{ path: '*', element: <App /> }], { initialEntries: ['/'] });
  render(<RouterProvider router={router} />);
  await user.click(screen.getByRole('link', { name: 'Applications' }));
  await user.click(screen.getByRole('link', { name: 'Profile' }));
  expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument();
  await router.navigate(-1); // back
  expect(await screen.findByRole('heading', { name: 'Applications' })).toBeInTheDocument();
  await router.navigate(-1);
  expect(await screen.findByRole('heading', { name: 'Overview' })).toBeInTheDocument();
  await router.navigate(1); // forward
  expect(await screen.findByRole('heading', { name: 'Applications' })).toBeInTheDocument();
});
