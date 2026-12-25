import { categoriesService } from "@/services/api/categories.service";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect } from "vitest";

import { vi, it } from "vitest";
import CategoriesSection from "./CategoriesSection";
import userEvent from "@testing-library/user-event";

vi.mock("@/services/api/categories.service", () => ({
  categoriesService: {
    getCategories: vi.fn(),
  },
}));

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
  }),
}));

const mockedGetCategories = vi.mocked(categoriesService.getCategories);

describe("CategoriesSection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("render categoryCard when the Api return success", async () => {
    mockedGetCategories.mockResolvedValue({
      data: [
        {
          id: "ljdhddf-slhskjhfjkh-slkflslks",
          name: "Seating",
          imageUrl:
            "https://ik.imagekit.io/dkcjoiln0/seating.svg?updatedAt=1797371433616",
          slug: "seating",
        },
        {
          id: "ljdhddf-slhskjhfjkh-slkflslks",
          name: "objects",
          imageUrl:
            "https://ik.imagekit.io/dkcjoiln0/objects.svg?updatedAt=1797371495238",
          slug: "objects",
        },
      ],
    } as Awaited<ReturnType<typeof categoriesService.getCategories>>);

    render(await CategoriesSection());

    const seatingImage = screen.getByRole("img", { name: /seating/i });
    expect(seatingImage).toBeInTheDocument();
    expect(seatingImage).toHaveAttribute(
      "src",
      expect.stringContaining(
        "https://ik.imagekit.io/dkcjoiln0/seating.svg?updatedAt=1797371433616",
      ),
    );
    expect(screen.getByText(/seating/i)).toBeInTheDocument();

    const objectsImage = screen.getByRole("img", { name: /object/i });
    expect(objectsImage).toBeInTheDocument();
    expect(objectsImage).toHaveAttribute(
      "src",
      expect.stringContaining(
        "https://ik.imagekit.io/dkcjoiln0/objects.svg?updatedAt=1797371495238",
      ),
    );
    expect(screen.getByText(/objects/i)).toBeInTheDocument();
  });

  it("display error when the api down", async () => {
    const user = userEvent.setup();
    mockedGetCategories.mockRejectedValue(new Error("API Error"));
    render(await CategoriesSection());
    expect(screen.queryByText(/seating/i)).not.toBeInTheDocument();
    const retryBtn = screen.getByRole("button", { name: /try again/i });
    expect(retryBtn).toBeInTheDocument();
    expect(screen.getByRole("heading",{level:2, name: /something went wrong/i}));
    await user.click(retryBtn);
    expect(refreshMock).toHaveBeenCalledTimes(1);
  });
});
