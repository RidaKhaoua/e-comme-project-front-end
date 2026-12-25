import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { beforeEach, describe, expect, vi, it } from "vitest";
import Menu from "./Menu";
import { LINKS } from "@/constants";

vi.mock("./Logo", () => ({
  default: () => (
    <a href="/" aria-label="stillmark">
      logo
    </a>
  ),
}));

describe("Menu", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("keeps mobile menu closed by default", () => {
    render(<Menu />);
    expect(
      screen.getByRole("button", { name: /menu-btn/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: /menu-navigation/i }),
    ).not.toBeInTheDocument();
  });

  it("opens menu and renders Logo and  links when MenuBtn is Clicked", async () => {
    const user = userEvent.setup();
    render(<Menu />);
    await user.click(screen.getByRole("button", { name: /menu-btn/i }));
    expect(
      screen.queryByRole("navigation", { name: /menu-navigation/i }),
    ).toBeInTheDocument();
    
    LINKS.forEach((link) => {
      const linkElement = screen.getByRole("link", { name: link.name });
      expect(linkElement).toBeInTheDocument();
      expect(linkElement).toHaveAttribute("href", link.href);
    });
  });

  it("closes menu when Close btn is clicked", async () => {
    const user = userEvent.setup();
    render(<Menu />);
    await user.click(screen.getByRole("button", { name: /menu-btn/i }));
    expect(
      screen.queryByRole("navigation", { name: /menu-navigation/i }),
    ).toBeInTheDocument();
    const closeBtnElement = screen.getByRole("button", {
      name: /close-menu/i,
    });
    expect(closeBtnElement).toBeInTheDocument();
    await user.click(closeBtnElement);
    expect(
      screen.queryByRole("navigation", { name: /menu-navigation/i }),
    ).not.toBeInTheDocument();
  });
});
