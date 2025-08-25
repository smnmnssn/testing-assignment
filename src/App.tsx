import "./App.css";
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { fetchTodos } from "./services/todoService";

export default function App() {
  const [todos, setTodos] = useState<{ id: number; text: string }[]>([]);
  const [dateTime, setDateTime] = useState<string>("");

  useEffect(() => {
    fetchTodos().then((initial) => setTodos(initial));
  }, []);

  function addTodo(text: string) {
    setTodos((prev) => [...prev, { id: Date.now(), text }]);
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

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
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Todo App</h1>
        <span style={{ fontSize: "0.9rem", color: "#555" }}>{dateTime}</span>
      </header>

      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}
