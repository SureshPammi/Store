import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./slices/productsSlice";
import cartReducer from "./slices/cartSlice";
import searchReducer from "./slices/searchSlice";

// Load cart state from localStorage (if it exists)
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("cartState");
    return serializedState ? JSON.parse(serializedState) : undefined;
  } catch (e) {
    console.warn("Error loading state:", e);
    return undefined;
  }
};

// Save cart state to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("cartState", serializedState);
  } catch (e) {
    console.warn("Error saving state:", e);
  }
};

// Load persisted state into Redux
const persistedState = {
  cart: loadState(),
};

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    search: searchReducer,
  },
  preloadedState: persistedState,
});

store.subscribe(() => {
  saveState(store.getState().cart);
});

export default store;
