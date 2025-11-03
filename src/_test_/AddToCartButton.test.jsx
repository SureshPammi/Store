import { render, fireEvent, screen } from "@testing-library/react";
import AddToCartButton from "../Components/AddToCartButton";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import React from "react";
import { addToCart } from "../slices/cartSlice";

// Create a mock store
const mockStore = configureStore([]);

// eslint-disable-next-line no-undef
describe("AddToCartButton", () => {
  // eslint-disable-next-line no-undef
  it("dispatches addToCart when clicked", () => {
    const store = mockStore({});
    const product = { id: 1, title: "Test Product" };

    render(
      <Provider store={store}>
        <AddToCartButton product={product} />
      </Provider>
    );

    const button = screen.getByRole("button", { name: /add to cart/i });
    fireEvent.click(button);

    const actions = store.getActions();
    // eslint-disable-next-line no-undef
    expect(actions[0]).toEqual(addToCart(product));
  });
});
