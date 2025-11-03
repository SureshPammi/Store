import React from "react";

// Sorting component placeholder
export default function Sorting({ sorting, setSorting }) {
  const handleSorting = (e) => {
    setSorting(e.target.value);
  };
  return (
    <div className="flex justify-end items-center">
      <label
        htmlFor="sorting"
        className="mr-2 text-xs font-medium text-gray-700"
      >
        Sort by
      </label>
      <select
        id="sorting"
        value={sorting}
        onChange={handleSorting}
        className="border border-gray-300 rounded-lg text-xs px-2 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      >
        <option value="default">Select</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to Low</option>
        <option value="newest">Newest</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}
