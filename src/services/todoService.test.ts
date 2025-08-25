import { describe, it, expect } from "vitest";
import { fetchTodos } from "../services/todoService";

describe("todoService", () => {
  it("returns mocked todo list", async () => {
    const todos = await fetchTodos();
    expect(Array.isArray(todos)).toBe(true);
    expect(todos.length).toBeGreaterThan(0);
    expect(todos[0]).toHaveProperty("id");
    expect(todos[0]).toHaveProperty("text");
  });
});
