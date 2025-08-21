
// Type definition for a single Todo
interface Todo { 
  id: number; 
  text: string; 
}

// Props for TodoList: an array of todos and a delete handler
interface TodoListProps {
  todos: Todo[]; 
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onDelete }: TodoListProps) {
  return (
    <ul role="list">
      {/* Loop through todos and render them */}
      {todos.map(t => (
        <li key={t.id} role="listitem">
          {t.text}
          {/* Delete button calls onDelete with todo id */}
          <button onClick={() => onDelete(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}