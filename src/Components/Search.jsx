import React from "react";

// Search component placeholder
export default function SearchProducts({ SearchProducts, setSearchProducts }) {
  const handleSearchProducts = (e) => {
    setSearchProducts(e.target.value);
    console.log("Searching for:", e.target.value);
  };
  return (
    <div className="w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          value={SearchProducts}
          onChange={handleSearchProducts}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-4.35-4.35M17 11A6 6 0 1111 5a6 6 0 016 6z"
          />
        </svg>
      </div>
    </div>
  );
}
