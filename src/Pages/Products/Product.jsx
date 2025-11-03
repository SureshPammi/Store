import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loadProducts } from "../../slices/productsSlice";
import { Button, Rating, Typography, Snackbar, Alert } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddToCartButton from "../../Components/AddToCartButton";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);
  const [product, setProduct] = React.useState(null);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(loadProducts());
    }
  }, [dispatch, items.length, id]);

  useEffect(() => {
    if (items.length > 0) {
      const prod = items.find((item) => item.id === parseInt(id));
      setProduct(prod);
    }
  }, [items, id]);

  if (!product) return <p className="text-center mt-10">Product not found</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Section - Image */}
      <div className="flex justify-center items-center bg-gray-50 rounded-xl p-6">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-96 object-contain rounded-lg"
        />
      </div>

      {/* Right Section - Product Info */}
      <div className="flex flex-col gap-4">
        <Typography variant="h5" className="font-semibold text-gray-800">
          {product.title}
        </Typography>

        <Typography variant="body2" className="text-gray-500">
          Category: {product.category}
        </Typography>

        <div className="flex items-center gap-2">
          <Rating
            value={product.rating?.rate || 4}
            precision={0.5}
            readOnly
            size="small"
            id="product-rating"
          />
          <Typography variant="body2" className="text-gray-500">
            ({product.rating?.count || 100} reviews)
          </Typography>
        </div>

        <Typography variant="h6" className="text-orange-600 font-bold">
          ₹{product.price}
        </Typography>

        <Typography variant="body1" className="text-gray-700 leading-relaxed">
          {product.description}
        </Typography>

        <div className="flex gap-3 mt-4">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
