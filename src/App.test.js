import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the morning dashboard sections', () => {
  render(<App />);

  expect(screen.getByText(/daily briefing/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /save your details/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /top headlines/i })).toBeInTheDocument();
});
