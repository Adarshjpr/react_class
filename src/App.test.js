import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => localStorage.clear());

test("add, toggle, filter, edit, delete aur persist", () => {
  const { unmount } = render(<App />);
  const input = screen.getByLabelText(/new task/i);

  // Khaali task add nahi hota
  userEvent.type(input, "   {enter}");
  expect(screen.getByText(/koi task nahi/i)).toBeInTheDocument();

  // Add
  userEvent.type(input, "Doodh lana{enter}");
  userEvent.type(input, "React padhna{enter}");
  expect(screen.getByText("Doodh lana")).toBeInTheDocument();
  expect(screen.getByText("2 items left")).toBeInTheDocument();

  // Toggle
  userEvent.click(screen.getByLabelText(/mark doodh lana as done/i));
  expect(screen.getByText("1 item left")).toBeInTheDocument();

  // Filters
  userEvent.click(screen.getByRole("button", { name: "Active" }));
  expect(screen.queryByText("Doodh lana")).not.toBeInTheDocument();
  userEvent.click(screen.getByRole("button", { name: "Completed" }));
  expect(screen.getByText("Doodh lana")).toBeInTheDocument();
  userEvent.click(screen.getByRole("button", { name: "All" }));

  // Edit: Enter = save
  userEvent.click(screen.getAllByRole("button", { name: "Edit" })[1]);
  const edit = screen.getByLabelText(/edit task/i);
  userEvent.clear(edit);
  userEvent.type(edit, "Hooks padhna{enter}");
  expect(screen.getByText("Hooks padhna")).toBeInTheDocument();

  // Edit: Esc = cancel
  userEvent.click(screen.getAllByRole("button", { name: "Edit" })[1]);
  userEvent.type(screen.getByLabelText(/edit task/i), " XYZ{esc}");
  expect(screen.getByText("Hooks padhna")).toBeInTheDocument();

  // Persist: dobara render par data wapas
  unmount();
  render(<App />);
  expect(screen.getByText("Hooks padhna")).toBeInTheDocument();

  // Clear completed + Delete
  userEvent.click(screen.getByRole("button", { name: /clear completed/i }));
  expect(screen.queryByText("Doodh lana")).not.toBeInTheDocument();
  userEvent.click(screen.getByRole("button", { name: "Delete" }));
  expect(screen.getByText(/koi task nahi/i)).toBeInTheDocument();
});
