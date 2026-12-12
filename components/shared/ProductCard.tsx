import React from "react";
import { Card, CardFooter, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { Button } from "../ui/button";
import { Heart, Star } from "lucide-react";
import { clsx } from "cn";

interface IProductCardProps {
  data: {
    imgUrl: string;
    alt?: string;
    price: number;
    newPrice?: number;
    categoryName: string;
    title: string;
    rating: number;
    numberOfsell: number;
    isBestseller: boolean;
    isNewProduct: boolean;
  };
  isFav?: boolean;
}

function ProductCard({ data, isFav }: IProductCardProps) {
  return (
    <Card className="relative">
      <div className="relative">
        <Image
          src={data.imgUrl}
          alt={data.alt ?? "unkwon"}
          className=" rounded-md  w-full h-55  object-cover"
        />
        <div
          className={clsx(
            "absolute top-1.5 left-0 right-0 px-1.5 flex items-center",
            data.isBestseller || data.isNewProduct ? "justify-between" : "justify-end",
          )}
        >
          {data.isBestseller ? (
            <div className="bg-surface-accent-tint p-2 rounded-md">
              <p className="text-action-primary text-xs">BESTSELLER</p>
            </div>
          ) : null}

          {data.isNewProduct ? (
            <div className="bg-surface-accent-tint p-2 rounded-md">
              <p className="text-action-primary text-xs">NEW</p>
            </div>
          ) : null}

          {isFav ? (
            <Button
              className="border-border-subtle! bg-surface-base!"
              variant={"outline"}
              size={"icon"}
            >
              <Heart className="size-5" />
            </Button>
          ) : null}
        </div>
      </div>
      <CardHeader className="space-y-1 px-0!">
        <h5 className="text-secondary text-xs font-medium">
          {data.categoryName}
        </h5>
        <CardTitle className="text-primary text-xl">{data.title}</CardTitle>
        <div className="text-secondary flex items-center gap-2">
          <Star className="size-5" />
          <p className="text-sm">{data.rating}</p>
          <p className="text-sm">({data.numberOfsell})</p>
        </div>
        <div className="flex items-center gap-2">
          {data.newPrice ? (
            <p className="text-primary">${data.newPrice}</p>
          ) : null}
          <p
            className={clsx(
              data.newPrice ? "line-through text-secondary" : "text-primary",
            )}
          >
            ${data.price}
          </p>
        </div>
      </CardHeader>
      <CardFooter className="border-t-0 px-0!">
        <Button className="w-full" variant={"outline"}>
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ProductCard;
