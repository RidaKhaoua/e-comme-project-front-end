import { ILandingProductsResponse } from "@/services/api/product.service";
import DEFAULT_Image from "../../../assets/images/Forma_Oak_Stool.svg";

export type IProductAdapterData = ReturnType<typeof productAdapter>;

export function productAdapter(data: ILandingProductsResponse) {
  
  return {
    newArrivals: data.newArrivals.map((item) => ({
      id: item.id,
      imgUrl: item.imageUrl,
      alt: "",
      price: item.price,
      newPrice: null,
      categoryName: item.category,
      title: item.name,
      rating: 5,
      numberOfsell: 10,
      isBestseller: false,
      isNewProduct: true,
      images: item.images[0],
    })),
    products: data.products.map((item) => ({
      id: item.id,
      imgUrl: item.imageUrl,
      alt: "",
      price: item.price,
      newPrice: null,
      categoryName: item.category,
      title: item.name,
      rating: 5,
      numberOfsell: 10,
      isBestseller: false,
      isNewProduct: false,
      images: item.images[0],
    })),
  };
}
