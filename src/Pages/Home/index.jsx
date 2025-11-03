import React from "react";
import HeroBanner from "../../Components/HeroBanner";
import { getProducts } from "../../Services/index";
import { useState, useEffect, useMemo } from "react";
import ProductCard from "../../Components/ProductCard";
import Sorting from "../../Components/Sorting";
import SearchProducts from "../../Components/Search";
import CategorySort from "../../Components/CategorySearch";

export default function Home() {
  const [Products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [category, setCategory] = useState("default");

  // Fetch Products Data
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        console.log(data);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products data", error);
      }
    };
    fetchProducts();
  }, []);

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    let result = Products.filter((product) => {
      if (searchTerm.trim()) {
        const matchesSearch = [product.category, product.title].some((field) =>
          field.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (!matchesSearch) return false;
      }
      // Then filter by category
      if (category !== "default") {
        return product.category === category;
      }

      return true;
    });

    result = result.sort((a, b) => {
      if (sortOption === "priceAsc") return a.price - b.price;
      if (sortOption === "priceDesc") return b.price - a.price;
      if (sortOption === "rating") return b.rating.rate - a.rating.rate;
      return 0;
    });

    return result;
  }, [Products, category, searchTerm, sortOption]);

  return (
    <>
      <div className="container mx-auto px-4">
        <HeroBanner />
        <div>
          <div className="flex flex-col md:flex-row justify-end items-end mb-6 gap-4">
            <SearchProducts
              SearchProducts={searchTerm}
              setSearchProducts={setSearchTerm}
            />
            <div className="ml-auto flex items-center gap-4">
              <CategorySort category={category} setCategory={setCategory} />
              <Sorting sorting={sortOption} setSorting={setSortOption} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="text-gray-500">No products found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
