// src/app/layout.jsx
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Pet Shop",
  description: "Pet Shop Next.js App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-orange-500 text-white px-6 py-4 flex justify-between">
          <h1 className="text-xl font-bold">🐾 Pet Shop</h1>

          <div className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/login">Login</Link>
            <Link href="/add-product">Add Product</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="min-h-screen p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4">
          © 2026 Pet Shop. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
