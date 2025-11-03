import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "/logo.png";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.qty, 0);
  return (
    <div className="m-0 p-2">
      <div className="bg-[#FF9500] h-10 flex items-center justify-center rounded-lg p-2 mb-4 text-white text-center">
        ✨ Fresh & Trending Products – Don’t Miss Out!{" "}
        <a href="#">{" \u2192 "}</a>
      </div>
      <header className="mx-auto border-b border-[#E4E4E7]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-6">
              {/* Logo */}
              <NavLink to="/" className="flex items-center space-x-2">
                <div className="w-16 h-16 rounded-md flex items-center justify-center">
                  <img src={Logo} alt="My Store" />
                </div>
              </NavLink>
            </div>

            <div className="flex items-center space-x-6">
              {/* Login link */}
              <NavLink
                to="/login"
                className="px-3 py-1 text-black rounded active:bg-[#FF9500] font-semibold active:text-white hover:bg-[#FF9500] hover:text-white"
              >
                Login
              </NavLink>

              {/* Cart icon */}
              <NavLink to="/cart" className="relative">
                <ShoppingCartIcon style={{ color: "#FF9500", fontSize: 28 }} />
                {/* Cart badge */}
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#ff5900] text-white text-xs rounded-full px-1">
                    {totalItems}
                  </span>
                )}
              </NavLink>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
