import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    // Add product to cart or increment quantity if it already exists
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },
    // Increment item quantity
    incrementItem: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.qty += 1;
      }
    },
    //
    decrementItem: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
        if (item && item.qty > 1) {
          item.qty -= 1;
        }
    },
    // Remove item from cart
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart, incrementItem, decrementItem } = cartSlice.actions;
export default cartSlice.reducer;
