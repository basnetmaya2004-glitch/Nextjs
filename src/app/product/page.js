"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { ProductCard } from "../components/common/ProductCard";

export default function Product() {
  let [product, setProduct] = useState([]);

  let getProducts = () => {
    axios.get("https://dummyjson.com/products").then((res) => {
      console.log(res.data);
      setProduct(res.data.products);
    });
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Loading test गर्न 3 sec delay);

  return (
    <div>
      <h1 className="text-3xl py-10 text-center">Product</h1>

      <div className="max-w-[1320px] mx-auto my-10">
        <div className="grid grid-cols-4 gap-4">
          {product.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}