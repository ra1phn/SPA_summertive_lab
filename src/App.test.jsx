import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Personal Project Showcase App", () => {
  test("displays the projects on the page", () => {
    render(<App />);

    expect(screen.getByText("Project 1")).toBeInTheDocument();
    expect(screen.getByText("Project 2")).toBeInTheDocument();
    expect(screen.getByText("Project 3")).toBeInTheDocument();
  });

  test("allows a user to add a project", async () => {
    const user = userEvent.setup();

    render(<App />);

    const titleInput = screen.getByPlaceholderText(
      "Enter project title"
    );

    const descriptionInput = screen.getByPlaceholderText(
      "Enter project description"
    );

    const addButton = screen.getByRole("button", {
      name: "Add",
    });

    await user.type(titleInput, "My New Project");
    await user.type(
      descriptionInput,
      "This is my new project."
    );

    await user.click(addButton);

    expect(
      screen.getByText("My New Project")
    ).toBeInTheDocument();

    expect(
      screen.getByText("This is my new project.")
    ).toBeInTheDocument();
  });

  test("allows a user to search for a project", async () => {
    const user = userEvent.setup();

    render(<App />);

    const searchInput = screen.getByPlaceholderText(
      "Search Projects"
    );

    await user.type(searchInput, "Project 1");

    expect(screen.getByText("Project 1")).toBeInTheDocument();
    expect(screen.queryByText("Project 2")).not.toBeInTheDocument();
    expect(screen.queryByText("Project 3")).not.toBeInTheDocument();
  });
});
