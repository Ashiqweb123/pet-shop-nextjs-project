"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function ItemDetailsPage() {
  const params = useParams(); // get :id
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Fetch product data from JSON
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        const item = data.find((p) => p.id === parseInt(params.id));
        setProduct(item);
      })
      .catch((err) => console.error(err));
  }, [params.id]);

  if (!product)
    return <p className="p-6 text-center text-xl font-semibold">Loading...</p>;

  return (
    <div className="min-h-screen p-6 bg-orange-50 flex flex-col items-center">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="self-start mb-6 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
      >
        ← Back
      </button>

      {/* Product Card */}
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Product Image */}
        <div className="relative w-full md:w-1/2 h-64 md:h-80 overflow-hidden rounded-lg hover:scale-105 transition-transform">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col gap-3">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          {/* Price */}
          <p className="text-orange-500 font-semibold text-xl">
            Price: ৳ {product.price}
          </p>

          {/* Category Badge */}
          <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            {product.category || "General"}
          </span>

          {/* Description */}
          <p className="text-gray-700">
            <span className="font-semibold">Description:</span>{" "}
            {product.description}
          </p>

          {/* Availability */}
          <p className="text-gray-700">
            <span className="font-semibold">Availability:</span> In Stock
          </p>

          {/* SKU */}
          <p className="text-gray-700">
            <span className="font-semibold">SKU:</span> #{product.id * 1000}
          </p>

          {/* Rating */}
          <p className="flex items-center gap-1 text-yellow-500">★★★★☆ (4/5)</p>

          {/* Add to Cart */}
          <button className="mt-4 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
