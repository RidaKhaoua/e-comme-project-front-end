import React from "react";
import { Card, CardFooter, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import { Button } from "../ui/button";
import { Heart, Star } from "lucide-react";
import { clsx } from "cn";
import { IProductImage } from "@/types/productImage";

interface IProductCardProps {
  data: {
    imgUrl: string;
    alt?: string;
    price: number;
    newPrice?: number | null;
    categoryName: string;
    title: string;
    rating: number;
    numberOfsell: number;
    isBestseller: boolean;
    isNewProduct: boolean;
    images: IProductImage;
  };
  isFav?: boolean;
}

function ProductCard({ data, isFav }: IProductCardProps) {
  return (
    <Card data-testid="product-card" className="relative  h-full flex flex-col ">
      <div className="relative">
        <Image
          loading="lazy"
          width={600}
          height={600}
          src={data.images.url}
          alt={data.alt ?? "Unknown product"}
          className="h-80 w-full rounded-md object-cover"
        />
        <div
          className={clsx(
            "absolute top-1.5 left-0 right-0 px-1.5 flex items-center",
            data.isBestseller || data.isNewProduct
              ? "justify-between"
              : "justify-end",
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
            aria-label="fav-btn"
              className="border-border-subtle! bg-surface-base!"
              variant={"outline"}
              size={"icon"}
            >
              <Heart className="size-5" />
            </Button>
          ) : null}
        </div>
      </div>
      <div className="h-full flex flex-col justify-between">
        <CardHeader className="space-y-1 mb-4  flex flex-col justify-between px-0!">
          <h5 className="text-secondary text-xs font-medium">
            {data.categoryName}
          </h5>
          <CardTitle className="md:truncate md:w-[22ch]  text-primary text-xl" title={data.title}>
            {data.title}
          </CardTitle>
          <div className="text-secondary flex items-center gap-1">
            <Star className="size-5 text-secondary" />
            <p aria-label="product-rating" className="text-sm">{data.rating}</p>
            <p aria-label="product-numberOfSell" className="text-sm">({data.numberOfsell})</p>
          </div>
          <div className="flex items-center gap-2">
            {data.newPrice ? (
              <p aria-label="product-new-price" className="text-primary">${data.newPrice}</p>
            ) : null}
            <p
            aria-label="product-price"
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
      </div>
    </Card>
  );
}

export default ProductCard;
