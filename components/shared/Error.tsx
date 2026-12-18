"use client";
import { ServerCrash } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

interface IErrorProps {
  title?: string;
  message: string;
  retry?: boolean;
}

function Error({
  title = "Something went wrong",
  message,
  retry,
}: IErrorProps) {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8">
      <div>
        <ServerCrash className="size-8" />
      </div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-sm text-secondary text-center">{message}</p>

      {retry && <Button onClick={() => router.refresh()}>Try again</Button>}
    </div>
  );
}

export default Error;
