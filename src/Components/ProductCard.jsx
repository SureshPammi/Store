import React from "react";
import starRating from "./Rating";
import { useNavigate } from "react-router-dom";
import { Button, Rating, Typography, Snackbar, Alert } from "@mui/material";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleErrorImg = (e) => {
    e.target.src =
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/2048px-No_image_available.svg.png";
  };
  return (
    <div
      onClick={() => navigate(`product/${product.id}`)}
      className="bg-white rounded-2xl cursor-pointer border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
    >
      <div className="relative w-full py-2 h-48 sm:h-52 md:h-44 lg:h-48 overflow-hidden border-b border-gray-100">
        <img
          src={product.image}
          alt="img"
          className="w-full h-full object-contain inset-0 m-auto"
          onError={handleErrorImg}
        />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <h3
          className="text-sm sm:text-base font-semibold text-gray-900 truncate"
          title="Product Title"
        >
          {product.title}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2">
          {product.description}
        </p>
        <p className="text-xs text-gray-600">
          Category: <span className="font-medium">{product.category}</span>
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-start gap-2 flex-row">
            <span className="text-gray-500 text-sm">
              {product.rating?.rate} {starRating(product.rating?.rate)} (
              {product.rating?.count})
            </span>
          </div>

          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">
              ${product.price}
            </div>
            <div className="text-xs text-gray-400">Inclusive of taxes</div>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
