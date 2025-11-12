"use client";

import Image from "next/image";
import { useState } from "react";
import Masonry from "react-masonry-css";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";


// ✅ Product Images
import pro1 from "../../public/imgs/cat1.jpg";
import pro2 from "../../public/imgs/cat2.jpg";
import pro3 from "../../public/imgs/cat3.jpg";
import pro4 from "../../public/imgs/dog1.jpg";
import pro5 from "../../public/imgs/dog2.jpg";

// ✅ Product Data
const products = [
  { id: 1, name: "Cute Cat", price: 499, image: pro1 },
  { id: 2, name: "Sleepy Cat", price: 549, image: pro2 },
  { id: 3, name: "Angry Cat", price: 399, image: pro3 },
  { id: 4, name: "Happy Dog", price: 699, image: pro4 },
  { id: 5, name: "Cool Dog", price: 749, image: pro5 },
];

export default function Products() {
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (id, value) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, value) }));
  };

  const handleAdd = (product) => {
    const qty = quantities[product.id] || 1;
    addToCart(product, qty);
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  const breakpointColumns = {
    default: 3,
    1024: 2,
    640: 1,
  };

  return (
    <section className="p-10 bg-gray-500">
      <h2 className="text-3xl  font-bold text-center mb-8">Our Pets</h2>

      <Masonry
        breakpointCols={breakpointColumns}
        className="flex gap-6"
        columnClassName="flex flex-col gap-6"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            className="card bg-base-100 w-80 shadow-md transform transition duration-300 hover:-rotate-1 hover:scale-105 hover:shadow-xl"
          >
            <figure className="px-6 pt-6">
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={300}
                className="rounded-xl"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">{product.name}</h3>
              <p className="text-gray-500">${product.price.toFixed(2)}</p>

              <div className="flex items-center gap-3 mt-4">
                <input
                  type="number"
                  min="1"
                  value={quantities[product.id] || 1}
                  onChange={(e) =>
                    handleQuantityChange(product.id, parseInt(e.target.value))
                  }
                  className="input input-bordered w-20 text-center"
                />
                <button
                  onClick={() => handleAdd(product)}
                  className="btn btn-primary"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </Masonry>
    </section>
  );
}
