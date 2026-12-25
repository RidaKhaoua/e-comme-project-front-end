import CategoryCard from "@/components/CategoryCard";
import Error from "@/components/shared/Error";
import { handleApiError } from "@/lib/utils";
import { categoriesService } from "@/services/api/categories.service";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

async function CategoriesSection() {
  try {
    const categoriesData = await categoriesService.getCategories();
    console.log(categoriesData);
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
        {categoriesData.data.map((cat, index) => (
          <CategoryCard key={index} name={cat.name} imageUrl={cat.imageUrl}/>
        ))}
      </div>
    );
  } catch (error) {
    return <Error message={handleApiError(error)} retry />;
  }
}

export default CategoriesSection;
