"use client";
import Logo from "./Logo";

import { Button } from "../ui/button";
import ListWithTitle from "../ListWithTitle";
import Container from "./Container";
import Link from "next/link";

function Footer() {
  return (
    <div className=" p-2 bg-surface-subtle border-t border-t-border-subtle py-6 ">
      <Container>
        <div className="md:flex md:justify-between space-y-2 md:space-y-0 py-4">
          {/* Left */}
          <div className=" md:flex-1/2 space-y-2">
            <Logo />
            <p className="text-secondary text-sm font-normal">
              Considered pieces for everyday living
            </p>
            <div className="flex items-center gap-3">
              <Link href="#">
                <Button variant={"outline"} size={"icon"}>{/* Insta */}</Button>
              </Link>
              <Link href="#">
                <Button variant={"outline"} size={"icon"}>{/* pinteresset */}</Button>
              </Link>
            </div>
          </div>
          {/* Right */}
          <div className="md:flex-1/2 md:flex md:items-center md:justify-between space-y-2 md:space-y-0">
            <ListWithTitle
              title="Shop"
              dataList={[
                {
                  name: "All Products",
                  href: "/products",
                },
                {
                  name: "New arrivals",
                  href: "/new_arrivals",
                },
                {
                  name: "Bestsellers",
                  href: "/bestsellers",
                },
              ]}
            />
            <ListWithTitle
              title="Help"
              dataList={[
                {
                  name: "Contact",
                  href: "/contact",
                },
                {
                  name: "Delivery & returns",
                  href: "/delivery_returns",
                },
                {
                  name: "Order tracking",
                  href: "/order_tracking",
                },
              ]}
            />
            <ListWithTitle
              title="Company"
              dataList={[
                {
                  name: "Our story",
                  href: "/story",
                },
                {
                  name: "Privacy Policy",
                  href: "/privacy_policy",
                },
                {
                  name: "Terms",
                  href: "/Terms",
                },
              ]}
            />
          </div>
        </div>
        <div className=" border-t border-t-border-subtle py-4 flex items-center justify-between">
          <p className="text-secondary text-sm">2026 Stillmark Studio</p>
        </div>
      </Container>
    </div>
  );
}

export default Footer;
