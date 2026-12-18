
import {
    Card,
    CardHeader,
    CardFooter,
  } from "@/components/ui/card";
  import { Skeleton } from "@/components/ui/skeleton";
import Container from "./Container";
  
  export function ProductCardSkeleton() {
    return (
      <Card className="relative">
        {/* Product Image */}
        <Skeleton className="w-full h-55 rounded-md bg-slate-200!" />
  
        <CardHeader className="space-y-3 px-0!">
          {/* Category */}
          <Skeleton className="h-3 w-20 bg-slate-200!" />
  
          {/* Product Name */}
          <Skeleton className="h-6 w-3/4 bg-slate-200!" />
  
          {/* Rating */}
          <Skeleton className="h-4 w-24 bg-slate-200!" />
  
          {/* Price */}
          <Skeleton className="h-5 w-16 bg-slate-200!" />
        </CardHeader>
  
        <CardFooter className="border-t-0 px-0!">
          {/* Add to cart */}
          <Skeleton className="h-10 w-full rounded-md bg-slate-200!" />
        </CardFooter>
      </Card>
    );
  }

  export function ProductSkeleton() {
    return (
      <section className="py-6">
        <Container>
          <Skeleton className="h-7 w-40 mb-6" />
  
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        </Container>
      </section>
    );
  }