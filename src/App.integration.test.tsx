// App.integration.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import App from "./App";

describe("App integration", () => {
  it("allows adding and deleting todos", async () => {
    const user = userEvent.setup();
    render(<App />);

    // add a todo
    const input = screen.getByLabelText("Todo");
    await user.type(input, "Integration Test Todo");
    await user.click(screen.getByRole("button", { name: /add/i }));

    // todo should appear in the list
    expect(screen.getByText("Integration Test Todo")).toBeInTheDocument();

    // delete the todo
    const deleteButton = screen.getByRole("button", { name: /delete/i });
    await user.click(deleteButton);

    // todo should disappear
    expect(screen.queryByText("Integration Test Todo")).not.toBeInTheDocument();
  });
});
