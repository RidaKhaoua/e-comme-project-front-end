import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import useCart from "@/features/cart/hooks/useCart";
import useAuth from "@/features/auth/hooks/useAuth";
import Header from "./Header";

// 1. Mock custom hooks
vi.mock("@/features/cart/hooks/useCart");
vi.mock("@/features/auth/hooks/useAuth");

// 2. Mock sub-components
vi.mock("./Logo", () => ({
  default: () => (
    <a href="/" aria-label="stillmark">
      Logo
    </a>
  ),
}));

vi.mock("./Navbar", () => ({
  default: () => <nav aria-label="main">Navbar</nav>,
}));

vi.mock("./SearchInput", () => ({
  default: () => <input data-testid="search-input" />,
}));

vi.mock("./Menu", () => ({
  default: () => <button type="button">Menu</button>,
}));

const mockedUseCart = vi.mocked(useCart);
const mockedUseAuth = vi.mocked(useAuth);

describe("Test Header", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders banner, navigation, login link and cart count for guest user", () => {
    mockedUseCart.mockReturnValue({ totalItems: 3 } as ReturnType<
      typeof useCart
    >);
    mockedUseAuth.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
    } as ReturnType<typeof useAuth>);
    render(<Header />);
    expect(screen.getByText(/complimentary shipping on orders over 150\$/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /stillmark/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByTestId("search-input")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute(
      "href",
      "/login",
    );
    const cartLink = screen.getByRole("link", { name: /shopping-cart/i });
    expect(cartLink).toBeInTheDocument();
    expect(cartLink).toHaveTextContent("3");
  });

  it("hides login link and caps cart badge at +9 when totalItems > 9", () => {
    mockedUseCart.mockReturnValue({
      totalItems: 14,
    } as ReturnType<typeof useCart>);
    mockedUseAuth.mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
    } as ReturnType<typeof useAuth>);

    render(<Header />);
    expect(
      screen.queryByRole("link", { name: /login/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /shopping-cart/i }),
    ).toHaveTextContent("+9");
  });
});
