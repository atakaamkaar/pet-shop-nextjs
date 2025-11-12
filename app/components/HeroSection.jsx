"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-pink-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-5xl px-6 py-20 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-cyan-200">
          Everything Your{" "}
          <span className="bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Pet
          </span>{" "}
          Loves
        </h1>
        <p className="mt-4 text-gray-600 md:text-lg">
          Healthy food, toys, and grooming—delivered fast.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="/products"
            className="rounded-xl px-6 py-3 bg-black text-white hover:opacity-90"
          >
            Shop Products
          </a>
          <a
            href="#features"
            className="rounded-xl px-6 py-3 border hover:bg-gray-50"
          >
            Explore
          </a>
        </div>
      </motion.div>
    </section>
  );
}
