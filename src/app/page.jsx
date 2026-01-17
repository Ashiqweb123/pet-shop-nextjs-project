// src/app/page.jsx
"use client";

import React from "react";

export default function HomePage() {
  const categories = ["Dogs", "Cats", "Birds", "Fish"];
  const popularProducts = [
    {
      id: 1,
      name: "Dog Food Premium",
      price: 1200,
      image: "/images/dog-food.jpg",
    },
    {
      id: 2,
      name: "Cat Toy Pack",
      price: 800,
      image: "/images/cat-toys.png",
    },
    {
      id: 3,
      name: "Bird Cage Deluxe",
      price: 5000,
      image: "/images/birds-cage.jpg",
    },
  ];
  const reviews = [
    { id: 1, name: "Alice", comment: "My dog loves it!" },
    { id: 2, name: "Bob", comment: "Great quality cat toys." },
    { id: 3, name: "Charlie", comment: "Fast delivery and good service!" },
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className=" py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Everything Your Pet Needs 🐾
        </h1>
        <p className="text-xl mb-6">
          Healthy food, toys, and accessories for your beloved pets.
        </p>
        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
          Shop Now
        </button>
      </section>

      {/* Categories */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-8">Pet Categories</h2>
        <div className="flex justify-center gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className=" border-amber-400 shadow p-6 rounded-lg w-40"
            >
              <h3 className="text-xl font-semibold">{cat}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold mb-8">Popular Products</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          {popularProducts.map((p) => (
            <div key={p.id} className=" shadow rounded-lg w-64 p-4">
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-cover rounded"
              />
              <h3 className="font-bold text-lg mt-2">{p.name}</h3>
              <p className="text-orange-500 font-semibold">৳ {p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-orange-300 text-black py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Services</h2>
        <div className="flex justify-center gap-12 flex-wrap">
          <div>🐶 Grooming</div>
          <div>🐱 Vet Consultation</div>
          <div>🦜 Training</div>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>
        <p>
          High-quality products, vet approved, and fast delivery for your pets!
        </p>
      </section>

      <section className="bg-orange-300 text-black py-16 text-center">
        <h2 className="text-3xl font-bold mb-8">Happy Customers</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white shadow p-6 rounded-lg w-64">
              <p>"{r.comment}"</p>
              <h4 className="font-bold mt-2">- {r.name}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Subscribe for Pet Tips & Offers
        </h2>
        <input
          type="email"
          placeholder="Enter your email"
          className="border px-4 py-2 rounded-l-lg w-64"
        />
        <button className="bg-orange-500 px-6 py-2 rounded-r-lg hover:bg-orange-600">
          Subscribe
        </button>
      </section>
    </div>
  );
}
