"use client";



import Link from "next/link";
import { PawPrint, Menu, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useCart } from "../context/CartContext";




export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems } = useCart(); // ✅ access cart data

  // calculate total items
  const totalItems = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const toggleMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-700 pr-6">
          <PawPrint className="w-6 h-6 text-orange-500" />
          PetStore
        </Link>

        {/* Center: Desktop Menu */}
        <nav className="hidden md:flex gap-6 font-medium text-gray-700">
          <Link href="/#products">Products</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        {/* Right: Cart + Mobile Menu Button */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Cart Icon (always on far right) */}
          <Link href="/cart" className="relative">
            <Button className="hover:bg-amber-400 relative">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="outline"
              className="border-2 border-gray-700"
              onClick={toggleMenu}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col p-4 gap-4">
            <li>
              <Link
                href="/#products"
                className="text-gray-700"
                onClick={toggleMenu}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/#services"
                className="text-gray-700"
                onClick={toggleMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/#about"
                className="text-gray-700"
                onClick={toggleMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/#contact"
                className="text-gray-700"
                onClick={toggleMenu}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
