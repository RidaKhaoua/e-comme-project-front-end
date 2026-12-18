
import HeadingSection from "@/components/shared/HeadingSection";
import { productService } from "@/services/api/product.service";

import { productAdapter } from "../adapters/products.adapter";
import ProductCard from "@/components/shared/ProductCard";
import Container from "@/components/shared/Container";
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

    if (isProducts) {
      return (
        <section id="products" className="py-6">
          <Container>
            <HeadingSection
              title="THE FAVORITES"
              subTitle="Products"
              link="/bestsellers"
              linkName="view all"
            />
            <div className=" grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
              {productAdapterData !== null &&
                productAdapterData.products.map((item) => (
                  <ProductCard key={item.id} data={item} isFav={true} />
                ))}
            </div>
          </Container>
        </section>
      );
    }

    if (isNewArrivalsProduct) {
      return (
        <section id="new_arrivals " className="py-6">
          <Container>
            <HeadingSection
              title="THE FAVORITES"
              subTitle="New Arrivals"
              link="/bestsellers"
              linkName="view all"
            />

            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
              {productAdapterData.newArrivals.map((item) => (
                <ProductCard key={item.id} data={item} isFav={true} />
              ))}
            </div>
          </Container>
        </section>
      );
    }
  } catch (error) {
    console.log(error)
    return <Error message={handleApiError(error)} />;
  }
}

export default ProductSection;
