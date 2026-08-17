import { render, screen } from '@testing-library/react';
import App from './App';

test('renders heading', () => {
  render(<App />);
  const heading = screen.getByText(/this is my page/i);
  expect(heading).toBeInTheDocument();
});
