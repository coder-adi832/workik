// Jest + React Testing Library Example Tests

import { render, screen, fireEvent } from '@testing-library/react';
import main from './main.jsx';

test('renders component without crashing', () => {
  render(<main />);
});

test('displays expected text', () => {
  render(<main />);
  expect(screen.getByText(/expected text/i)).toBeInTheDocument();
});

test('handles button click', () => {
  render(<main />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText(/clicked/i)).toBeInTheDocument();
});

test('matches snapshot', () => {
  const { asFragment } = render(<main />);
  expect(asFragment()).toMatchSnapshot();
});

test('renders with given props', () => {
  render(<main title="Test Title" />);
  expect(screen.getByText(/test title/i)).toBeInTheDocument();
});