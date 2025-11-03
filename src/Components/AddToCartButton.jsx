import React, { useState } from "react";
import { Button } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { addToCart } from "../slices/cartSlice";
import { useDispatch } from "react-redux";
import { Snackbar, Alert } from "@mui/material";

export default function AddToCartButton({ product }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    setOpen(true); // show snackbar
  };

  setTimeout(() => {
    setOpen(false);
  }, 2000);

  const handleClose = (e, reason) => {
    if (reason === "clickaway") return;
    e.stopPropagation();
    setTimeout(() => {
      setOpen(false);
    }, 500);
  };
  return (
    <>
      <Button
        variant="contained"
        color="warning"
        startIcon={<ShoppingCartIcon />}
        className="!bg-orange-500 hover:!bg-orange-600"
        onClick={handleAddToCart}
      >
        Add to Cart
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {product.title} added to cart!
        </Alert>
      </Snackbar>
    </>
  );
}
