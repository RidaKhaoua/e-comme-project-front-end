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
          <Link key={index} href={cat.name.toLowerCase()}>
            <div className=" space-y-1">
              <Image
                width={500}
                height={500}
                loading="lazy"
                className="object-contain rounded-m w-full h-80"
                alt={cat.name}
                src={cat.imageUrl}
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-primary font-semibold">{cat.name}</p>
                <MoveRight className="size-4 text-primary" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    );
  } catch (error) {
    return <Error message={handleApiError(error)} retry />;
  }
}

export default CategoriesSection;
