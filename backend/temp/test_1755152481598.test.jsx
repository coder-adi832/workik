// Jest + React Testing Library Example Tests

import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

test('renders component without crashing', () => {
  render(<App />);
  expect(screen.getByText(/Hello World/i)).toBeInTheDocument();
});

test('displays expected text', () => {
  render(<App />);
  expect(screen.getByText(/expected text/i)).toBeInTheDocument();
});

test('handles button click', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText(/clicked/i)).toBeInTheDocument();
});

test('matches snapshot', () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});

test('renders with given props', () => {
  render(<App title="Test Title" />);
  expect(screen.getByText(/test title/i)).toBeInTheDocument();
});