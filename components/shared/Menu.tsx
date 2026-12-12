"use client";

import { MenuIcon, MoveRight, X } from "lucide-react";

import Logo from "./Logo";
import { LINKS } from "@/constants";
import Link from "next/link";
import { useState } from "react";

function Menu() {
  const [toggleMenu, setToggleMenu] = useState(false);

  const handleToggleMenu = () => {
    setToggleMenu((prev) => !prev);
  };
  return (
    <div className="md:hidden ">
      <MenuIcon  onClick={handleToggleMenu} className="cursor-pointer" />
      {toggleMenu ? (
        <div className="bg-surface-base  px-4 py-4 absolute border border-border-subtle w-10/12  rounded-xl top-20 left-1/2 right-1/2 -translate-x-1/2">
          <div  className="flex items-center justify-between border-b border-border-subtle p-4">
            <Logo />
            <div className=" cursor-pointer w-9  h-9 flex items-center justify-center border border-border-subtle rounded-md">
              <X  onClick={() => setToggleMenu(false)} className="size-5" />
            </div>      
          </div>
          {/* Navs */}
          <nav className="space-y-2 mt-4">
            {LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="flex items-center font-medium   gap-4 justify-center rounded-md border border-border-subtle py-4"
              >
                {link.name}
                <MoveRight className="size-5   text-text-primary" />
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}

export default Menu;
