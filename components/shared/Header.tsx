"use client";

import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import Navbar from "./Navbar";
import SearchInput from "./SearchInput";
import { Handbag, Search, User } from "lucide-react";
import Menu from "./Menu";
import useCart from "@/features/cart/hooks/useCart";
import useAuth from "@/features/auth/hooks/useAuth";

function Header() {
  const { totalItems } = useCart();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <div className="flex items-center justify-center bg-surface-accent-tint text-text-secondary h-7 text-xs">
        Complimentary shipping on orders over 150$
      </div>
      <header className=" flex items-center h-24  border-b border-surface-subtle ">
        <Container className="flex-1">
          <div className=" flex items-center justify-between py-2 relative">
            {/* Menu mobile */}
            <Menu  />
            {/* Logo */}
            <Logo />  
            {/* Navbar */}
            <Navbar />
            {/* Utility Navigation */}
            <div className="flex items-center gap-2">
              <div className="hidden xl:block">
                <SearchInput />
              </div>
              <div className="flex items-center gap-2">
                <Search className="size-5 text-action-primary  xl:hidden" />
                {isAuthenticated ? (
                  // Call component profile
                  ""
                ) : (
                  <Link href={"/login"} aria-label="Login">
                    <User className="size-5 text-action-primary" />
                  </Link>
                )}

                <Link href={"#"} aria-label="shopping-cart">
                  <div className="relative ">
                    <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-action-primary text-surface-base text-xs flex items-center justify-center">
                      {totalItems > 9 ? "+9" : totalItems}
                    </div>
                    <Handbag className="size-5 text-action-primary" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </header>
    </div>
  );
}

export default Header;
