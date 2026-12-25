import { productService } from "@/services/api/product.service";
import { beforeEach, describe, vi, it, expect } from "vitest";
import { productAdapter } from "../adapters/products.adapter";
import { render, screen } from "@testing-library/react";
import ProductSection from "./ProductSection";
import userEvent from "@testing-library/user-event";
import ProductCard from "@/components/shared/ProductCard";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

vi.mock("@/services/api/product.service.ts", () => ({
  productService: {
    getNewArrivalsProductAndoneProductFromEveryCategory: vi.fn(),
  },
}));

vi.mock("../adapters/products.adapter", () => ({
  productAdapter: vi.fn(),
}));

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
  }),
}));

const mockedGetNewArrivalsProductAndOneProductFromEveryCategory = vi.mocked(
  productService.getNewArrivalsProductAndoneProductFromEveryCategory,
);
const mockedAdapter = vi.mocked(productAdapter);

const baseData = {
  id: "hdhdshd-skjjhdhsh-dhsldh",
  title: "Cream Bouclé Accent Armchair",
  alt: "Cream Bouclé Accent Armchair",
  categoryName: "seating",
  images: {
    id: "dhfk",
    fileId: "kjshsjhf-shfhs",
    productId: "jsfhkshf-slfhs-fslfh",
    position: 0,
    isPrimary: true,
    url: "https://ik.imagekit.io/dkcjoiln0/products/seating/Cream%20Boucl%C3%A9%20Accent%20Armchair.jpeg?updatedAt=1797443133214",
    createdAt: "14-12-2026T00:00:00",
  },
  imgUrl: "",
  isBestseller: false,
  isNewProduct: false,
  newPrice: null,
  numberOfsell: 5,
  price: 99.99,
  rating: 5,
};

describe("ProductSection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("render Products Data when isProduct is true", async () => {
    mockedGetNewArrivalsProductAndOneProductFromEveryCategory.mockResolvedValue(
      {
        products: [
          {
            id: "dhdkhskfhshs-lshfshfkshf-slhfhssf",
            category: "seating",
            categoryId: "jdhdh-dkjhdhhd-dkdhd",
            description: "this is product",
            name: "seating product",
            price: 99.99,
            stock: 20,
            sku: "seating-001",
            imageUrl: "",
            images: [
              {
                id: "hfkhd-hdhd-djkjgd",
                fileId: "shsjgf-skjjjf-skfhs",
                productId: "dhdhdhfj-hjhfjshf-jfhsf",
                position: 0,
                isPrimary: true,
                url: "https://ik.imagekit.io/dkcjoiln0/products/seating/Cream%20Boucl%C3%A9%20Accent%20Armchair.jpeg?updatedAt=1797443133214",
                createdAt: "14-10-2026T00:00:00",
              },
            ],
            createdAt: "14-10-2026T00:00:00",
            updatedAt: "14-10-2026T00:00:00",
          },
        ],
        newArrivals: [
          {
            id: "dhdkhskfhshs-lshfshfkshf-slhfhssf",
            category: "seating",
            categoryId: "jdhdh-dkjhdhhd-dkdhd",
            description: "this is product",
            name: "seating product",
            price: 99.99,
            stock: 20,
            sku: "seating-001",
            imageUrl: "",
            images: [
              {
                id: "hfkhd-hdhd-djkjgd",
                fileId: "shsjgf-skjjjf-skfhs",
                productId: "dhdhdhfj-hjhfjshf-jfhsf",
                position: 0,
                isPrimary: true,
                url: "https://ik.imagekit.io/dkcjoiln0/products/seating/Mid-Century%20Teak%20&%20Cane%20Lounge%20Chair.jpeg?updatedAt=1797443133343",
                createdAt: "14-10-2026T00:00:00",
              },
            ],
            createdAt: "14-10-2026T00:00:00",
            updatedAt: "14-10-2026T00:00:00",
          },
        ],
      } as Awaited<
        ReturnType<
          typeof productService.getNewArrivalsProductAndoneProductFromEveryCategory
        >
      >,
    );

    mockedAdapter.mockReturnValue({
      products: [baseData],
      newArrivals: [{ ...baseData, isNewProduct: true }],
    });

    render(await ProductSection({ isProducts: true }));
    expect(screen.getByTestId(/product-card/i)).toBeInTheDocument();
    const imageElement = screen.getByRole("img", {
      name: /Cream Bouclé Accent Armchair/i,
    });
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute(
      "src",
      expect.stringContaining(
        encodeURIComponent(
          "https://ik.imagekit.io/dkcjoiln0/products/seating/Cream%20Boucl%C3%A9%20Accent%20Armchair.jpeg?updatedAt=1797443133214",
        ),
      ),
    );
    expect(screen.getByRole("heading", { level: 5, name: /seating/i }));
    expect(
      screen.getByText(/Cream Bouclé Accent Armchair/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("paragraph", { name: /product-rating/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("paragraph", { name: /product-numberOfSell/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("paragraph", { name: /product-price/i }));
    expect(screen.getByRole("button", { name: /add to cart/i }));
  });

  it("display error when the api is down", async () => {
    const user = userEvent.setup();
    mockedGetNewArrivalsProductAndOneProductFromEveryCategory.mockRejectedValue(
      new Error("API Error"),
    );
    render(await ProductSection({ isProducts: true }));
    const retryBtn = screen.getByRole("button", { name: /try again/i });
    expect(retryBtn).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /something went wrong/i }),
    );
    await user.click(retryBtn);
    expect(refreshMock).toHaveBeenCalledTimes(1);
  });

  it("check if the bestseller displayed", () => {
    render(<ProductCard data={{ ...baseData, isBestseller: true }} />);
    expect(screen.getByText(/bestseller/i)).toBeInTheDocument();
  });
  it("check if the bestseller isn't displayed", () => {
    render(<ProductCard data={{ ...baseData, isBestseller: false }} />);
    expect(screen.queryByText(/bestseller/i)).not.toBeInTheDocument();
  });

  it("check if  NEW displayed on the product", () => {
    render(<ProductCard data={{ ...baseData, isNewProduct:true }} />);
    expect(screen.getByText(/new/i)).toBeInTheDocument();
  });
  it("check if NEW isn't displayed on the product", () => {
    render(<ProductCard data={{ ...baseData, isNewProduct:false }} />);
    expect(screen.queryByText(/new/i)).not.toBeInTheDocument();
  });

  it("check if the Fav button is displayed", () => {
    render(<ProductCard data={{...baseData}} isFav/>)
    expect(screen.queryByRole("button", {name:/fav-btn/i})).toBeInTheDocument();
  })

  it("check if the Fav button isn't displayed", () => {
    render(<ProductCard data={{...baseData}}/>)
    expect(screen.queryByRole("button", {name:/fav-btn/i})).not.toBeInTheDocument();
  })
});
