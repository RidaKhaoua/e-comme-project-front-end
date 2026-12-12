"use client";

import { Star } from "lucide-react";

interface ITestmonialProps {
  rating: number;
  description: string;
  userName: string;
  productName: string;
}

function Testimonial({
  rating,
  description,
  userName,
  productName,
}: ITestmonialProps) {
  return (
    <div className="border border-border-subtle rounded-md space-y-2 px-2 py-3">
      {rating < 0 ? (
        <Star className="size-3 text-action-primary" />
      ) : (
        <div className="flex items-center">
          {Array.from({ length: rating }, (_, index) => index + 1).map(
            (_, index) => (
              <Star key={index} className="size-3 text-action-primary" />
            ),
          )}
        </div>
      )}
      <p className="text-primary text-sm font-normal ">{description}</p>
      <p className="text-xs text-primary font-semibold">{userName}</p>
      <p className="text-secondary font-normal text-[11px]">{productName}</p>
    </div>
  );
}

export default Testimonial;
