// src/components/TodoList.test.tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TodoList from '../components/TodoList';
import "@testing-library/jest-dom";

describe('TodoList', () => {
  it('renders todos as list items', () => {
    const todos = [
      { id: 1, text: 'Buy milk' },
      { id: 2, text: 'Learn TDD' },
    ];
    const onDelete = vi.fn();

    render(<TodoList todos={todos} onDelete={onDelete} />);

    // Verify list and items
const list = screen.getByRole('list', { name: /todos/i });
    const items = within(list).getAllByRole('listitem');

    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText('Buy milk')).toBeInTheDocument();
    expect(within(items[1]).getByText('Learn TDD')).toBeInTheDocument();
  });

  it('calls onDelete with the correct id when Delete is clicked', async () => {
    const user = userEvent.setup();
    const todos = [
      { id: 1, text: 'Buy milk' },
      { id: 2, text: 'Learn TDD' },
    ];
    const onDelete = vi.fn();

    render(<TodoList todos={todos} onDelete={onDelete} />);

    // Simulate clicking the "Delete" button for the second todo
    const list = screen.getByRole('list', { name: /todos/i });
    const items = within(list).getAllByRole('listitem');

    await user.click(within(items[1]).getByRole('button', { name: /delete/i }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(2);
  });

  it('works even if two todos have the same text (correct row is deleted)', async () => {
    const user = userEvent.setup();
    const todos = [
      { id: 1, text: 'Assignment' },
      { id: 2, text: 'Assignment' },
    ];
    const onDelete = vi.fn();

    render(<TodoList todos={todos} onDelete={onDelete} />);

    // Ensure the correct row gets deleted, not just the first match
    const list = screen.getByRole('list', { name: /todos/i });
    const items = within(list).getAllByRole('listitem');

    await user.click(within(items[1]).getByRole('button', { name: /delete/i }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(2);
  });

  it('shows empty state message when list is empty', () => {
    const onDelete = vi.fn();
    render(<TodoList todos={[]} onDelete={onDelete} />);

    // Verify that empty message is shown instead of a list
    expect(screen.getByLabelText(/no-todos/i)).toHaveTextContent('No todos yet');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
