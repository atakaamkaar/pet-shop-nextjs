"use client";
import { useRouter } from "next/navigation";
import {useCart} from "../context/CartContext"
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";



export default function SuccessPage() {

const router = useRouter();
const { clearCart } = useCart();

const handleBackHome = () => {
  clearCart();
  router.push("/");
};

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white text-purple-700 p-6">
      <CheckCircle2 size={80} className="text-green-500 mb-6" />
      <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
      <p className="text-gray-600 mb-8 text-center">
        Thank you for your purchase. Your order has been placed successfully.
      </p>

      <Link
        href="/"
        onClick={handleBackHome}
        className="bg-purple-700 text-white py-3 px-6 rounded-md hover:bg-purple-800 transition"
      >
        Back to Home
      </Link>

      <Link
        href="/cart"
        className="mt-4 flex items-center justify-center gap-2 text-purple-700 hover:underline"
      >
        <ArrowLeft size={18} /> View Cart
      </Link>
    </section>
  );
}
