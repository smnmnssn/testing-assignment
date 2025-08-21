// TodoForm.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TodoForm from '../components/TodoForm';

describe('TodoForm', () => {
  it('calls onAdd with trimmed text and clears input on button click', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText('Todo');
    await user.type(input, '  Learn TDD  ');
    await user.click(screen.getByRole('button', { name: /add/i }));

    // onAdd should be called with trimmed text
    expect(onAdd).toHaveBeenCalledWith('Learn TDD');

    // Input should be cleared
    expect((input as HTMLInputElement).value).toBe('');
  });

  it('ignores empty/whitespace input', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: /add/i }));

    // onAdd should not be called for empty input
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('submits when pressing Enter', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText('Todo');
    await user.type(input, 'Write test{enter}');

    // onAdd should be called with the entered text
    expect(onAdd).toHaveBeenCalledWith('Write test');
  });

  it('does not clear input if only whitespace entered', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText('Todo');
    await user.type(input, '   ');
    await user.click(screen.getByRole('button', { name: /add/i }));

    // onAdd should not be called
    expect(onAdd).not.toHaveBeenCalled();

    // Input should still contain whitespace
    expect((input as HTMLInputElement).value).toBe('   ');
  });
});
