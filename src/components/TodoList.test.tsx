import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TodoList from '../components/TodoList';
import "@testing-library/jest-dom";

describe('TodoList', () => {
  it('render todos as list items', () => {
    const todos = [
      { id: 1, text: 'Köp mjölk' },
      { id: 2, text: 'Lär dig TDD' },
    ];
    const onDelete = vi.fn();

    render(<TodoList todos={todos} onDelete={onDelete} />);

    const list = screen.getByRole('list');
    const items = screen.getAllByRole('listitem');
    expect(list).toBeInTheDocument();
    expect(items).toHaveLength(2);
    expect(screen.getByText('Köp mjölk')).toBeInTheDocument();
    expect(screen.getByText('Lär dig TDD')).toBeInTheDocument();
  });

  it('calls onDelete with the right id when Delete is clicked', async () => {
    const user = userEvent.setup();
    const todos = [
      { id: 1, text: 'Köp mjölk' },
      { id: 2, text: 'Lär dig TDD' },
    ];
    const onDelete = vi.fn();

    render(<TodoList todos={todos} onDelete={onDelete} />);

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    await user.click(deleteButtons[1]); // klicka "Delete" på andra raden (id:2)

    expect(onDelete).toHaveBeenCalledWith(2);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
