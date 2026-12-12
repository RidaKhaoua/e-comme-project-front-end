"use client";

import Link from "next/link";
import { LINKS } from "@/constants";
function Navbar() {
  return (
    <nav className="md:block hidden">
      <ul className="flex items-center gap-6">
        {LINKS.map((link, index) => (
          <li key={index}>
            <Link className="text-primary text-sm font-medium" href={link.name}>{link.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
