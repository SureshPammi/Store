import React from "react";
import { Button, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  incrementItem,
  decrementItem,
} from "../../slices/cartSlice";
import { Link } from "react-router-dom";

const onCheckout = () => {
  alert("Proceeding to checkout...");
};

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total price
  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-600">
        <ShoppingCartCheckoutIcon style={{ fontSize: 60, color: "#FF9500" }} />
        <Typography variant="h6" className="mt-4">
          Your cart is empty
        </Typography>
        <Typography variant="body2" className="text-gray-500">
          Add some products to get started!
        </Typography>
        <Link
          to={"/"}
          className="w-auto inline-block mt-4 bg-[#FF9500] text-white py-2 px-4 rounded hover:bg-orange-600"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Typography
        variant="h5"
        className="mb-6 font-bold text-gray-800 border-b pb-2"
      >
        Shopping Cart ({cartItems.length} items)
      </Typography>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain rounded-md"
              />
              <div className="flex-1 ml-4">
                <Typography variant="subtitle1" className="font-semibold">
                  {item.title}
                </Typography>
                <Typography variant="body2" className="text-gray-500">
                  ₹{item.price} × {item.qty}
                  <div className="flex items-center gap-2">
                    <IconButton
                      color="warning"
                      size="small"
                      onClick={() => dispatch(decrementItem(item.id))}
                    >
                      <RemoveIcon />
                    </IconButton>

                    <span className="px-3 py-1 border rounded-lg text-gray-800 font-medium">
                      {item.qty}
                    </span>

                    <IconButton
                      color="warning"
                      size="small"
                      onClick={() => dispatch(incrementItem(item.id))}
                    >
                      <AddIcon />
                    </IconButton>
                  </div>
                </Typography>
              </div>

              <div className="flex items-center gap-2">
                <Typography
                  variant="body1"
                  className="font-bold text-orange-600"
                >
                  ₹{(item.price * item.qty).toFixed(2)}
                </Typography>
                <IconButton
                  color="error"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <DeleteIcon />
                </IconButton>
              </div>
            </div>
          ))}
          <div className="mt-4 flex justify-between items-center">
            <Link
              to={"/"}
              className="w-auto inline-block mt-4 bg-[#FF9500] text-white py-1 px-2 rounded hover:bg-orange-600"
            >
              <AddIcon />
              Add More Items
            </Link>
            <button
              onClick={() => {
                if (
                  window.confirm("Are you sure you want to clear the cart?")
                ) {
                  cartItems.forEach((item) =>
                    dispatch(removeFromCart(item.id))
                  );
                }
              }}
              className="bg-red-500 text-xs text-white px-2 py-2 rounded-md hover:bg-red-600 transition"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-gray-50 p-6 rounded-xl shadow-md flex flex-col justify-between">
          <div>
            <Typography variant="h6" className="font-bold text-gray-700 mb-4">
              Order Summary
            </Typography>

            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Subtotal</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Shipping</span>
              <span>₹{total > 0 ? 40 : 0}</span>
            </div>

            <div className="border-t my-3"></div>

            <div className="flex justify-between font-semibold text-gray-800">
              <span>Total</span>
              <span>₹{(total + (total > 0 ? 40 : 0)).toFixed(2)}</span>
            </div>
          </div>

          <Button
            variant="contained"
            color="warning"
            startIcon={<ShoppingCartCheckoutIcon />}
            className="!mt-6 !bg-[#FF9500] hover:!bg-orange-600 w-full"
            onClick={onCheckout}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
