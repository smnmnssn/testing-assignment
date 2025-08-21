import { useState } from "react";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState("");

  return (
    <form>
      {/*Controlled input field bound to state */}
      <input
        aria-label="Todo" // Label for testing
        value={text} // Value comes from state
        onChange={e => setText(e.target.value)} // Updates state when typing
      />
      {/* Submit button */}
      <button type="submit">Add</button>
    </form>
  );
}
