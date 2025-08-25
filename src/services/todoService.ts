// src/services/todoService.ts
export type Todo = { id: number; text: string };

export async function fetchTodos(): Promise<Todo[]> {
  await new Promise((r) => setTimeout(r, 20));
  return [
    { id: 1, text: "Mocked: Buy milk" },
    { id: 2, text: "Mocked: Write tests" },
    { id: 3, text: "Mocked: Pay bills" },
    { id: 4, text: "Mocked: Wash car" },
    { id: 5, text: "Mocked: Repair bicycle" },
  ];
}
