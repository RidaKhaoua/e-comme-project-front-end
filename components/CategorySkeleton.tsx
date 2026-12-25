
import Container from "./shared/Container";
import { Card, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";


function CategoryCardSkeleton() {
  return (
    <Card className="relative">
      {/* Product Image */}
      <Skeleton className="w-full h-55 rounded-md bg-slate-200!" />
      <CardHeader className="space-y-3 px-0!">
        {/* Category */}
        <Skeleton className="h-3 w-20 bg-slate-200!" />
      </CardHeader>
    </Card>
  );
}

function CategorySkeleton() {
  return (
    <section className="py-6">
      <Container>
        <Skeleton className="h-7 w-40 mb-6" />

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <CategoryCardSkeleton key={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CategorySkeleton;
