
import { productService } from "@/services/api/product.service";
import { productAdapter } from "../adapters/products.adapter";
import ProductCard from "@/components/shared/ProductCard";
import Error from "@/components/shared/Error";
import { handleApiError } from "@/lib/utils";

interface IProductSectionProps {
  isProducts?: boolean;
  isNewArrivalsProduct?: boolean;
}

async function ProductSection({
  isNewArrivalsProduct,
  isProducts,
}: IProductSectionProps) {
  try {
    const data =
      await productService.getNewArrivalsProductAndoneProductFromEveryCategory();
    const productAdapterData = productAdapter(data);
    console.log(productAdapterData)

    if (isProducts) {
      return (
            <div className=" grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
              {productAdapterData !== null &&
                productAdapterData.products.map((item) => (
                  <ProductCard key={item.id} data={item} isFav={true} />
                ))}
            </div>
      );
    }

    if (isNewArrivalsProduct) {
      return (
        
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
              {productAdapterData.newArrivals.map((item) => (
                <ProductCard key={item.id} data={item} isFav={true} />
              ))}
            </div>
      );
    }
  } catch (error) {
    console.log(error)
    return <Error message={handleApiError(error)} retry />;
  }
}

export default ProductSection;
