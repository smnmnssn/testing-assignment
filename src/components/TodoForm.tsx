// TodoForm.tsx
import { useState } from 'react';

export default function TodoForm({ onAdd }: { onAdd: (t: string) => void }) {
  const [text, setText] = useState('');

  function addTodo() {
    const t = text.trim();
    if (!t) return;
    onAdd(t);
    setText('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addTodo();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        aria-label="Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {/* IMPORTANT: avoid native submit path in tests */}
      <button type="button" onClick={addTodo}>
        Add
      </button>
    </form>
  );
}
