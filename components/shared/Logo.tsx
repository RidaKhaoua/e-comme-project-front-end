import Link from "next/link";

function Logo() {
  return (
    <Link href={"/"} aria-label="stillmark" className="flex items-center gap-0.5">
      <p className="text-text-primary tracking-tight text-3xl font-display">
        stillmark
      </p>
      <div className="bg-action-primary rounded-full size-1"></div>
    </Link>
  );
}

export default Logo;
