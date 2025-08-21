// src/components/TodoList.tsx

interface Todo {
  id: number;
  text: string;
}

interface TodoListProps {
  todos: Todo[];
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <p aria-label="no-todos">No todos yet</p>;
  }

  return (
    <ul aria-label="Todos">
      {todos.map((t) => (
        <li key={t.id}>
          <span>{t.text}</span>
          <button
            type="button"
            aria-label={`Delete ${t.text}`}
            onClick={() => onDelete(t.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
