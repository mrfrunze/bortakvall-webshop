import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../../types/cart";
import { loadCart, saveCart } from "../../utils/storage";

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(
        (i) => i.product_id === action.payload.product_id
      );

      if (existing) {
        existing.qty += action.payload.qty;
      } else {
        state.items.push(action.payload);
      }
      saveCart(state.items);
    },

    increaseQty(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.product_id === action.payload);
      if (item) {
        item.qty += 1;
        saveCart(state.items);
      }
    },

    decreaseQty(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.product_id === action.payload);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) {
          state.items = state.items.filter(
            (i) => i.product_id !== action.payload
          );
        }
        saveCart(state.items);
      }
    },

    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (i) => i.product_id !== action.payload
      );
      saveCart(state.items);
    },

    clearCart(state) {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;