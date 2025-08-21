// TodoForm.tsx
import { useState } from 'react';

interface TodoFormProps {
  onAdd: (t: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState(''); 

  // Validate and add a todo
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
      {/* Accessible label for the input field */}
      <label htmlFor="todo-input">New Todo</label>
      <input
        id="todo-input"
        aria-label="Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {/* Button uses type="button" to avoid triggering native submit twice */}
      <button type="button" aria-label="add-todo" onClick={addTodo}>
        Add
      </button>
    </form>
  );
}
