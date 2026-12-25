import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { beforeEach, describe, vi, it, expect } from "vitest";
import Navbar from "./Navbar";
import { LINKS } from "@/constants";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

const mockedUsePathname = vi.mocked(usePathname);

describe("Navbar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("renders all navigation links expected count", () => {
    mockedUsePathname.mockReturnValue("/");

    render(<Navbar />);
    const listElement = screen.getByRole("list", { name: /navigation-list/i });
    expect(listElement).toBeInTheDocument();
    const listItemElement = screen.getAllByRole("listitem", {
      name: /navigation-list-item/i,
    });
    expect(listItemElement).toHaveLength(LINKS.length);
  });

  it("applies text-secondary class to the active link only (case-insensitive)", () => {
    const activeLink = LINKS[0];
    const otherLink = LINKS[1];
    mockedUsePathname.mockReturnValue(activeLink.href.toUpperCase());

    render(<Navbar />);
    const activeElement = screen.getByRole("link", { name: activeLink.name });
    const otherElement = screen.getByRole("link", { name: otherLink.name });
    expect(activeElement).toHaveClass("text-secondary");
    expect(otherElement).not.toHaveClass("text-secondary");
  });
});
