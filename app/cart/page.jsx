"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "@/app/context/CartContext"; // ✅ import your context

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart(); // ✅ access global cart
  const isEmpty = cartItems.length === 0;

  // ✅ Step 3: Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="min-h-screen flex flex-col items-center justify-start p-6 bg-white text-purple-700">
      <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center">
        Your Cart
      </h1>

      {/* Table Header */}
      <div className="w-full max-w-4xl border-b border-gray-200 pb-2 mb-4 flex justify-between text-sm font-semibold">
        <span className="flex-1 text-center">PRODUCT</span>
        <span className="flex-1 text-center">QUANTITY</span>
        <span className="flex-1 text-center">PRICE</span>
        <span className="flex-1 text-center">REMOVE</span>
      </div>

      {/* ✅ Step 2: Display cart items OR show empty message */}
      {isEmpty ? (
        <p className="text-gray-400 mt-10">Your cart is currently empty.</p>
      ) : (
        <div className="w-full max-w-4xl flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b border-gray-100 pb-3"
            >
              <span className="flex-1 text-center">{item.name}</span>
              <span className="flex-1 text-center">{item.quantity}</span>
              <span className="flex-1 text-center">
                ${item.price * item.quantity}
              </span>
              <span className="flex-1 text-center">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </span>
            </div>
          ))}

          {/* ✅ Step 3: Display Total */}
          <div className="flex justify-end mt-6 text-lg font-semibold">
            Total: ${totalPrice.toFixed(2)}
          </div>
        </div>
      )}

      {/* ✅ Step 4: Buttons */}
      <div className="mt-16 flex flex-col gap-4 w-full max-w-sm">
        <Link
          href="/checkout"
          className="flex items-center justify-center gap-2 bg-purple-700 text-white py-3 rounded-md hover:bg-purple-800 transition"
        >
          Check Out <ArrowRight size={18} />
        </Link>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 border border-purple-700 text-purple-700 py-3 rounded-md hover:bg-purple-50 transition"
        >
          <ArrowLeft size={18} /> Back To All Products
        </Link>
      </div>
    </section>
  );
}
