import "./App.css";
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

export default function App() {
  // Initialize directly from localStorage
  const [todos, setTodos] = useState<{ id: number; text: string }[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [dateTime, setDateTime] = useState<string>("");

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(text: string) {
    setTodos([...todos, { id: Date.now(), text }]);
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  // clock
  useEffect(() => {
    function updateTime() {
      const now = new Date();
      const formatted = now.toLocaleString("sv-SE", {
        dateStyle: "short",
        timeStyle: "short",
      });
      setDateTime(formatted);
    }
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Todo App</h1>
        <span style={{ fontSize: "0.9rem", color: "#555" }}>{dateTime}</span>
      </header>
      
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}
