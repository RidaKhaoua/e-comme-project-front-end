"use client";
import { IRootState } from "@/store";
import { ICartItem } from "@/types/cart.type";
import { useMemo } from "react";
import { useSelector } from "react-redux";

const useCart = () => {
  const cartState = useSelector((state: IRootState) => state.cart);

  const items: ICartItem[] = useMemo(() => {
    return cartState.items;
  }, [cartState.items]);

  const totalItems = useMemo(() => {
    return items.reduce((sum, i) => sum + i.quantity, 0);
  }, []);

  return {
    items,
    totalItems,
    totalPrice: cartState.totalPrice,
  };
};

export default useCart;
