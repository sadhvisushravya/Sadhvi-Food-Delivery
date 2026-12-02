import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import api from './api';

jest.mock('./api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    interceptors: { response: { use: jest.fn(), eject: jest.fn() } },
  },
  setAuthToken: jest.fn(),
  errorMessage: jest.fn(),
}));

beforeEach(() => {
  // Create React App resets mock implementations before each test, so set them up here
  api.get.mockResolvedValue({ data: { status: 'ok' } });
  api.interceptors.response.use.mockReturnValue(1);
  localStorage.clear();
  window.history.pushState({}, '', '/');
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

test('shows the menu with six dishes plus the food of the day', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /bliss on a plate/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /add to cart/i })).toHaveLength(7);
});

test('adding items updates the cart count and totals', () => {
  render(<App />);
  userEvent.click(screen.getAllByRole('button', { name: /add to cart/i })[0]);
  userEvent.click(screen.getAllByRole('button', { name: /add to cart/i })[0]);
  expect(screen.getByLabelText(/cart, 2 items/i)).toBeInTheDocument();

  userEvent.click(screen.getByLabelText(/cart, 2 items/i));
  expect(screen.getByRole('heading', { name: /your cart/i })).toBeInTheDocument();
  expect(screen.getByText(/total \(2 items\): rs\.398/i)).toBeInTheDocument();
});

test('checkout asks logged-out visitors to log in first', () => {
  render(<App />);
  userEvent.click(screen.getAllByRole('button', { name: /add to cart/i })[0]);
  userEvent.click(screen.getByLabelText(/cart, 1 items/i));
  userEvent.click(screen.getByRole('button', { name: /login to checkout/i }));
  expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
});

test('signup form shows validation messages without calling the server', () => {
  window.history.pushState({}, '', '/signup');
  render(<App />);
  userEvent.click(within(screen.getByRole('main')).getByRole('button', { name: /sign up/i }));
  expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
  expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  expect(screen.getByText(/use at least 8 characters/i)).toBeInTheDocument();
});
