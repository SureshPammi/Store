import React, { useEffect, useState } from "react";
import { getProducts } from "../Services";

// Sort by Category component placeholder
export default function CategorySort({ category, setCategory }) {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getProducts();
        const categories = [...new Set(data.map((item) => item.category))];
        setCategories(categories);
        console.log("Retrieving Data", data);
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="flex justify-end items-center">
      <label
        htmlFor="sorting"
        className="mr-2 text-xs font-medium text-gray-700"
      >
        Category
      </label>
      <select
        id="sorting"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-300 rounded-lg text-xs px-2 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      >
        <option value="default">Select</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
