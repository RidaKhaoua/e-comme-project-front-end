"use client";

import { MenuIcon, MoveRight, X } from "lucide-react";

import Logo from "./Logo";
import { LINKS } from "@/constants";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/button";

function Menu() {
  const [toggleMenu, setToggleMenu] = useState(false);

  const handleToggleMenu = () => {
    setToggleMenu((prev) => !prev);
  };
  return (
    <div id="menu" className="md:hidden ">
      <Button
        onClick={handleToggleMenu}
        variant={"link"}
        type="button"
        aria-label="menu-btn"
      >
        <MenuIcon className="cursor-pointer" />
      </Button>
      {toggleMenu ? (
        <div className="bg-surface-base  px-4 py-4 absolute border border-border-subtle w-10/12  rounded-xl top-20 left-1/2 right-1/2 -translate-x-1/2">
          <div className="flex items-center justify-between border-b border-border-subtle p-4">
            <Logo />
            <Button
              onClick={() => setToggleMenu(false)}
              variant={"outline"}
              aria-label="close-menu"
              className="cursor-pointer w-9  h-9 flex items-center justify-center border border-border-subtle rounded-md"
            >
              <X className="size-5" />
            </Button>
          </div>
          {/* Navs */}
          <nav aria-label="menu-navigation" className="space-y-2 mt-4">
            {LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="flex items-center font-medium gap-4 justify-center rounded-md border border-border-subtle py-4 hover:bg-secondary/20 transition-colors"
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
