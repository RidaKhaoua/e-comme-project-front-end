"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { MoveRight } from "lucide-react";

interface IHeadingSectionProps {
  title: string;
  subTitle: string;
  link?: string;
  linkName?: string;
}

function HeadingSection({
  title,
  subTitle,
  link,
  linkName,
}: IHeadingSectionProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="space-y-1 mb-4">
        <p className="text-action-primary text-xs font-bold">{title}</p>
        <p className="text-primary text-2xl md:text-4xl font-display">{subTitle}</p>
      </div>
      {link ? (
        <div>
          <Link href={link}>
            <Button
              variant={"outline"}
              className="flex items-center justify-between"
            >
              {linkName}
              <MoveRight className="size-4" />
            </Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export default HeadingSection;
