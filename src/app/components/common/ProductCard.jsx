


import React from "react";
import Link from "next/link";

export const ProductCard = ({ product }) => {
  if (!product) return null;

  return (
    <figure className="bg-white rounded-lg shadow-md p-4">
      <img
        src={product.thumbnail || "https://placehold.co/400x300?text=No+Image"}
        alt={product.title || "Product image"}
        className="w-full h-60 object-cover rounded-lg"
        onError={(e) => {
          e.target.src = "https://placehold.co/400x300?text=No+Image";
        }}
      />

      <h3 className="text-xl font-bold mt-4">{product.title}</h3>

      <p className="text-gray-600 mt-2 line-clamp-2">
        {product.description}
      </p>

      <p className="text-lg font-bold mt-2">
        ${product.price?.toFixed(2)}
      </p>

      <Link href={`/product/${product.id}`}>
        <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700 w-full">
          Read More
        </button>
      </Link>
    </figure>
  );
};