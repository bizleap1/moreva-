"use client";

import { useRef } from "react";
import { fullName } from "@/data/products";
import { useCart } from "./CartProvider";

export default function AddToCart({ product, qty = 1, showIcon = false }) {
  const { add } = useCart();
  const lockRef = useRef(0);

  const handleClick = () => {
    const now = Date.now();
    if (now - lockRef.current < 450) return;
    lockRef.current = now;
    add(product.handle, qty);
  };

  return (
    <button
      className="button"
      type="button"
      aria-label={`Add ${fullName(product)} to cart`}
      onClick={handleClick}
    >
      {showIcon && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 7h12l1 13H5L6 7Z" />
          <path d="M9 7V6a3 3 0 0 1 6 0v1" />
        </svg>
      )}
      <span>Add to cart</span>
    </button>
  );
}
