import { ICategory } from "@/types/category.type";
import { apiClient } from "./axios.config";
import { IMeta } from "@/types/meta.type";

export const categoriesService = {
  getCategories: async (): Promise<ICategoriesResponse> => {
    const { data } = await apiClient.get<ICategoriesResponse>("/categories");
    return data;
  },
};

export interface ICategoriesResponse {
  data: ICategory[];
  meta: IMeta;
}
