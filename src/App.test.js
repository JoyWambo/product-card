import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders product card with name", () => {
  render(<App />);
  const nameElement = screen.getByRole("heading", {
    level: 5,
    name: /Wireless Headphones/i,
  });
  expect(nameElement).toBeInTheDocument();
});
