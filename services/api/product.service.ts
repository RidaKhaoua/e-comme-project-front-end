
import { IProduct } from "@/types/product.type";
import { apiClient } from "./axios.config";

export const productService = {
  getNewArrivalsProductAndoneProductFromEveryCategory:
    async (): Promise<ILandingProductsResponse> => {
      const { data } = await apiClient.get<ILandingProductsResponse>(
        "/products/newArrivalsAndProducts",
      );

      return data;
    },
};

export interface ILandingProductsResponse {
  newArrivals: IProduct[];
  products: IProduct[];
}
