"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      router.push("/success");
    }, 2000); // Simulate payment delay
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white text-purple-700 p-6">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

      <div className="w-full max-w-md bg-purple-50 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Payment Details</h2>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <input
            type="text"
            placeholder="Card Number"
            className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="MM/YY"
              className="border border-gray-300 p-3 rounded-md w-1/2 focus:ring-2 focus:ring-purple-500 outline-none"
            />
            <input
              type="password"
              placeholder="CVV"
              className="border border-gray-300 p-3 rounded-md w-1/2 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>
        </form>

        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full mt-6 bg-purple-700 text-white py-3 rounded-md hover:bg-purple-800 transition"
        >
          {isProcessing ? "Processing..." : "Pay Now"}
        </button>

        <Link
          href="/cart"
          className="flex items-center justify-center gap-2 mt-4 text-purple-700 hover:underline"
        >
          <ArrowLeft size={18} /> Back to Cart
        </Link>
      </div>
    </section>
  );
}
