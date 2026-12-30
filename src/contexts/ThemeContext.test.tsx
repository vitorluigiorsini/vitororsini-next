import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { ThemeProvider, useThemeContext } from "./ThemeContext";

function ThemeControls() {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <div>
      <span>Current theme: {theme}</span>
      <button onClick={toggleTheme}>Toggle theme</button>
    </div>
  );
}

function renderThemeControls() {
  return render(
    <ThemeProvider>
      <ThemeControls />
    </ThemeProvider>
  );
}

describe("ThemeProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-color-scheme: dark)",
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("starts in the device color scheme when there is no saved choice", async () => {
    renderThemeControls();

    expect(await screen.findByText("Current theme: dark")).toBeInTheDocument();
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    });
  });

  it("restores the visitor's saved theme over the device color scheme", async () => {
    localStorage.setItem("theme", "light");

    renderThemeControls();

    expect(await screen.findByText("Current theme: light")).toBeInTheDocument();
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    });
  });

  it("toggles the theme and remembers the visitor's choice", async () => {
    renderThemeControls();

    fireEvent.click(await screen.findByRole("button", { name: "Toggle theme" }));

    expect(await screen.findByText("Current theme: light")).toBeInTheDocument();
    expect(localStorage.getItem("theme")).toBe("light");
    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    });
  });
});
