import { render, screen } from "@testing-library/react";
import React from "react";
import SearchProducts from "../Components/Search";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";

const mockStore = configureStore([]);
// eslint-disable-next-line no-undef
describe("SearchProducts Component", () => {
  // eslint-disable-next-line no-undef
  it("should render correctly", () => {
    const store = mockStore({
      search: {
        query: "",
      },
    });
    render(
      <Provider store={store}>
        <SearchProducts />
      </Provider>
    );
    // eslint-disable-next-line no-undef
    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });
});
