"use client";

import React, { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const res = await fetch("http://localhost:3001/api/products", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Terjadi Kesalahan Fetch");
          setMessage(data.message);
        }
        console.log(data);
        setProducts(data);
      } catch {
        setError(error);
        setMessage("Terjadi Kesalahan");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((item) =>
    item?.name?.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="min-h-screen p-3">
        <h1 className="text-center font-bold text-5xl mb-4">Products Data</h1>
        <div className="text-center">
          <input
            type="search"
            placeholder="Search Data.."
            className="w-full border border-gray-600 bg-gray-200 p-4 rounded-2xl m-3"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 bg-gray-200 text-center border rounded-2xl p-3 ">
          {error && <p>{error.message || "Tidak ada data"}</p>}

          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="border border-gray-700 bg-gray-300 rounded-2xl"
            >
              <h1 className="text-2xl">Product : {item.id}</h1>
              <h2 className="text-2xl"> Name : {item.name}</h2>
              <h2 className="text-2xl"> Description : {item.description}</h2>
              <h2 className="text-2xl"> Price : {item.price}</h2>
              <h2 className="text-2xl">
                {" "}
                Category : {item.category.category_name}
              </h2>
              <h2 className="text-2xl"> Stock : {item.in_stock}</h2>
            </div>
          ))}
        </div>
      </div>
      <h1>Welcome To My Products</h1>
    </>
  );
}
