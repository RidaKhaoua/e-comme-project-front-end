import { ICategory } from "./category.type";
import { IProductImage } from "./productImage";

export interface IProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  category: ICategory["name"];
  images: IProductImage[];
  imageUrl: string;
  sku: string;
  createdAt: string;
  updatedAt: string;
}
