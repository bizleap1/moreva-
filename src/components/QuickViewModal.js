"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PACKS, products, rupees } from "@/data/products";
import { useCart } from "./CartProvider";
import { LIFESTYLE_BY_HANDLE, Packs } from "./ProductCard";

export default function QuickViewModal({ product, open, onClose, returnFocusRef }) {
  const router = useRouter();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const { add } = useCart();

  const variants = useMemo(
    () => products.filter((item) => item.name === product.name),
    [product.name]
  );

  const [activeHandle, setActiveHandle] = useState(product.handle);
  const [qty, setQty] = useState(1);
  const [mediaMode, setMediaMode] = useState("pack");

  useEffect(() => {
    if (open) {
      setActiveHandle(product.handle);
      setQty(1);
      setMediaMode("pack");
    }
  }, [open, product.handle]);

  const activeProduct = useMemo(
    () => variants.find((v) => v.handle === activeHandle) || product,
    [variants, activeHandle, product]
  );

  const lifestyle = LIFESTYLE_BY_HANDLE[activeProduct.handle];

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;

    if (open && !d.open) {
      d.showModal();
      closeBtnRef.current?.focus();
    } else if (!open && d.open) {
      d.close();
      returnFocusRef?.current?.focus();
    }

    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open, returnFocusRef]);

  function handleAddToCart() {
    add(activeProduct.handle, qty);
    onClose();
  }

  function handleBuyNow() {
    add(activeProduct.handle, qty);
    onClose();
    router.push("/checkout");
  }

  const hasSavings =
    typeof activeProduct.compareAtPrice === "number" &&
    activeProduct.compareAtPrice > activeProduct.price;

  return (
    <dialog
      ref={dialogRef}
      className="qv-dialog"
      aria-labelledby={`qv-title-${product.handle}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="qv-inner">
        <button
          ref={closeBtnRef}
          type="button"
          className="qv-close"
          aria-label="Close quick view"
          onClick={onClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="qv-grid">
          <div className="qv-media-col">
            <div className="qv-media">
              {mediaMode === "lifestyle" && lifestyle ? (
                <Image
                  src={lifestyle.src}
                  width={1024}
                  height={1024}
                  sizes="320px"
                  alt={lifestyle.alt}
                  className="qv-lifestyle-img"
                />
              ) : (
                <Packs product={activeProduct} />
              )}
            </div>

            {lifestyle && (
              <div className="qv-thumbs" role="group" aria-label="Product views">
                <button
                  type="button"
                  className={mediaMode === "pack" ? "qv-thumb is-active" : "qv-thumb"}
                  aria-label="Packshot view"
                  aria-pressed={mediaMode === "pack"}
                  onClick={() => setMediaMode("pack")}
                >
                  <Image
                    src={PACKS[activeProduct.packs[0]].src}
                    width={80}
                    height={80}
                    alt=""
                  />
                </button>
                <button
                  type="button"
                  className={mediaMode === "lifestyle" ? "qv-thumb is-active" : "qv-thumb"}
                  aria-label="Lifestyle view"
                  aria-pressed={mediaMode === "lifestyle"}
                  onClick={() => setMediaMode("lifestyle")}
                >
                  <Image
                    src={lifestyle.src}
                    width={80}
                    height={80}
                    alt=""
                  />
                </button>
              </div>
            )}
          </div>

          <div className="qv-info">
            <h2 id={`qv-title-${product.handle}`}>{activeProduct.name}</h2>
            <div className="qv-meta">
              <strong className="qv-price">{rupees(activeProduct.price)}</strong>
              {hasSavings && (
                <>
                  <span className="card-compare">
                    {rupees(activeProduct.compareAtPrice)}
                  </span>
                  <span className="card-save">
                    Save {rupees(activeProduct.compareAtPrice - activeProduct.price)}
                  </span>
                </>
              )}
              <span className="qv-size">{activeProduct.size}</span>
            </div>
            <p className="qv-desc">{activeProduct.line}</p>

            <div className="qv-variants">
              <span className="pdp-label">Pack size</span>
              <div className="pdp-variant-list" role="group" aria-label="Pack size">
                {variants.map((v) => {
                  const isSelected = v.handle === activeProduct.handle;
                  return (
                    <button
                      key={v.handle}
                      type="button"
                      className={isSelected ? "pdp-variant is-active" : "pdp-variant"}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setActiveHandle(v.handle);
                        setMediaMode("pack");
                      }}
                    >
                      {v.size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="qv-qty">
              <span className="pdp-label">Quantity</span>
              <div className="qty">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={qty >= 20}
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="qv-actions">
              <button
                type="button"
                className="button qv-add-btn qv-add-outline"
                onClick={handleAddToCart}
              >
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
                <span>Add to cart</span>
              </button>
              <button
                type="button"
                className="button qv-buy-btn"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
              <Link
                href={`/products/${activeProduct.handle}`}
                className="qv-details-link"
                onClick={onClose}
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
