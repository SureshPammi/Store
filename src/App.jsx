import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./Components/Header";

import Home from "./Pages/Home";
import Login from "./Pages/Login/Login";
import Cart from "./Pages/Cart/Cart";
import Layout from "./Pages/Layout";
import Footer from "./Components/Footer";
import ProductDetails from "./Pages/Products/Product";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
