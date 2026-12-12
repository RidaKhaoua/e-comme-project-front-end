"use client";

import { cn } from "cn";
import { ReactNode } from "react";

interface IContainerProps {
  children: ReactNode;
  className?: string;
}

function Container({ children, className }: IContainerProps) {
  return (
    <div className={cn("max-w-330 mx-auto px-4  md:px-6 2xl:px-8", className)}>{children}</div>
  );
}

export default Container;
