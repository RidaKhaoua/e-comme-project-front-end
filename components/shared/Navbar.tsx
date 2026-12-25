"use client";

import Link from "next/link";
import { LINKS } from "@/constants";
import { usePathname } from "next/navigation";
import { cn } from "cn";
function Navbar() {
  const path = usePathname();
 
  return (
    <nav id="navbar" className="md:block hidden">
      <ul aria-label="navigation-list" className="flex items-center gap-6">
        {LINKS.map((link, index) => (
          <li aria-label="navigation-list-item" key={index}>
            <Link
              className={cn(
                "text-sm font-medium",
                path.toLocaleLowerCase() === link.href ? "text-secondary" : "text-primary",
              )}
              href={link.href}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
