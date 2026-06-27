import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Calculator App', () => {
  it('renders the calculator display and keypad', () => {
    render(<App />);

    expect(screen.getByLabelText(/calculator application/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/calculator display/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /one/i })).toBeInTheDocument();
  });

  it('performs addition correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /two/i }));
    await user.click(screen.getByRole('button', { name: /add/i }));
    await user.click(screen.getByRole('button', { name: /three/i }));
    await user.click(screen.getByRole('button', { name: /equals/i }));

    const display = screen.getByLabelText(/calculator display/i);
    expect(within(display).getByText('5')).toBeInTheDocument();
  });

  it('shows an error message for division by zero', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /one/i }));
    await user.click(screen.getByRole('button', { name: /divide/i }));
    await user.click(screen.getByRole('button', { name: /zero/i }));
    await user.click(screen.getByRole('button', { name: /equals/i }));

    expect(screen.getAllByText('Error').length).toBeGreaterThan(0);
  });
});
