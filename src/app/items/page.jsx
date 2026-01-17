"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ItemsPage() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-orange-50">
      <h1 className="text-3xl font-bold mb-6 text-center">Items & Products</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow p-4 flex flex-col items-center"
          >
            <Image
              src={p.image}
              alt={p.name}
              width={200}
              height={200}
              className="rounded object-cover mb-4"
            />
            <h2 className="font-bold text-lg mb-1 text-center">{p.name}</h2>
            <p className="text-sm text-gray-600 mb-2 text-center">
              {p.description}
            </p>
            <p className="text-orange-500 font-semibold text-center">
              ৳ {p.price}
            </p>

            {/* Details Button */}
            <button
              onClick={() => router.push(`/items/${p.id}`)}
              className="mt-2 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
