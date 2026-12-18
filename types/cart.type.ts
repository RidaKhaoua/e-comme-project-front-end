import { IProduct } from "./product.type";

export interface ICartItem {
  id: string;
  cartId: string;
  productId: string;
  product?: IProduct;
  price: number;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICart {
  id: string;
  userId: string;
  items: ICartItem[];
  checkout: boolean;
  createdAt: string;
  updatedAt: string;
}
