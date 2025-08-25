// App.integration.test.tsx
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { vi } from "vitest";

vi.mock("./services/todoService", () => ({
  fetchTodos: vi.fn().mockResolvedValue([]), // start empty
}));

describe("App integration", () => {
  // Ensure persisted todos from previous runs don't affect this test
  beforeEach(() => {
    localStorage.clear();
  });

  it("allows adding todos and deleting the specific matching row", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText("Todo");
    await user.type(input, "Alpha");
    await user.click(screen.getByRole("button", { name: /add/i }));

    await user.clear(input);
    await user.type(input, "Integration Test Todo");
    await user.click(screen.getByRole("button", { name: /add/i }));

    const itemsAfterAdd = screen.getAllByRole("listitem");
    expect(itemsAfterAdd).toHaveLength(2);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Integration Test Todo")).toBeInTheDocument();

    const targetItem = screen.getByText("Integration Test Todo").closest("li")!;
    const deleteButton = within(targetItem).getByRole("button", {
      name: /delete/i,
    });
    await user.click(deleteButton);

    expect(screen.queryByText("Integration Test Todo")).not.toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();

    const itemsAfterDelete = screen.getAllByRole("listitem");
    expect(itemsAfterDelete).toHaveLength(1);
  });
});
