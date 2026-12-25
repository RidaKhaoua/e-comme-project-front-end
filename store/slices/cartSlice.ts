import { ICart } from "@/types/cart.type";
import { createSlice } from "@reduxjs/toolkit";

interface ICartState extends ICart {
  totalItems: number;
  totalPrice: number;
}

const initialState: ICartState = {
  id: "",
  userId: "",
  items: [],
  checkout: false,
  createdAt: "",
  updatedAt: "",
  totalItems: 0,
  totalPrice: 0,
};

const authSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
});

export const {} = authSlice.actions;
export default authSlice.reducer;
