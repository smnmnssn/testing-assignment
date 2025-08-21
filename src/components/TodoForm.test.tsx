import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TodoForm from '../components/TodoForm';

describe('TodoForm', () => {
  it('calls onAdd with trimmed text and clears input on submit', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText('Todo');
    await user.type(input, '  Learn TDD  ');
    await user.click(screen.getByRole('button', { name: /add/i }));

    // Expect onAdd to have been called with trimmed text
    expect(onAdd).toHaveBeenCalledWith('Learn TDD');
    
    // Input field should be cleared after submit
    expect((input as HTMLInputElement).value).toBe('');
  });

  it('ignores empty/whitespace input', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    // Click "Add" without typing anything
    await user.click(screen.getByRole('button', { name: /add/i }));
    expect(onAdd).not.toHaveBeenCalled();
  });
});
