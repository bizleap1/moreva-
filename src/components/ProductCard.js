"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import AddToCart from "./AddToCart";
import QuickViewModal from "./QuickViewModal";

export const LIFESTYLE_BY_HANDLE = {
  "moreva-moringa-powder-100g": {
    src: "/images/category-powder-lifestyle.jpg",
    alt: "MOREVA Moringa Powder 100g pouch on a kitchen table",
  },
  "moreva-super-moringa-tablets-60": {
    src: "/images/category-tablets-lifestyle.jpg",
    alt: "MOREVA Super Moringa Tablets 60-tablet bottle on a kitchen table",
  },
  "moreva-moringa-wellness-bundle": {
    src: "/images/category-bundles-lifestyle.jpg",
    alt: "MOREVA Daily Start bundle on a kitchen table",
  },
};

export function Packs({ product, eager = false }) {
  return (
    <div className={`packs packs-${product.packs.length}`}>
      {product.packs.map((name, i) => (
        <Image
          key={i}
          src={PACKS[name].src}
          width={PACKS[name].width}
          height={PACKS[name].height}
          sizes="(max-width: 559px) 100px, (max-width: 999px) 45vw, 320px"
          alt={product.packs.indexOf(name) === i ? PACKS[name].alt : ""}
          priority={eager}
          loading={eager ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product: p, showDescription = true }) {
  const [quickOpen, setQuickOpen] = useState(false);
  const triggerRef = useRef(null);
  const hasSavings =
    typeof p.compareAtPrice === "number" && p.compareAtPrice > p.price;
  const lifestyle = LIFESTYLE_BY_HANDLE[p.handle];

  return (
    <article className="card">
      <div className="card-tile-wrap">
        <Link
          href={`/products/${p.handle}`}
          prefetch
          className={lifestyle ? "card-tile has-lifestyle" : "card-tile"}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Packs product={p} />
          {lifestyle && (
            <Image
              src={lifestyle.src}
              width={1024}
              height={1024}
              sizes="(max-width: 559px) 45vw, 320px"
              alt=""
              className="card-lifestyle-hover"
              loading="lazy"
            />
          )}
        </Link>
        {hasSavings && (
          <span className="card-save-badge">
            Save {rupees(p.compareAtPrice - p.price)}
          </span>
        )}
        <button
          ref={triggerRef}
          type="button"
          className="quick-view-trigger"
          aria-label={`Quick view ${p.name}, ${p.size}`}
          onClick={() => setQuickOpen(true)}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
            <circle cx="12" cy="12" r="2.75" />
          </svg>
        </button>
      </div>

      <div className="card-body">
        <div className="card-head">
          <h3>
            <Link href={`/products/${p.handle}`} prefetch>
              {p.name}
            </Link>
          </h3>
          <p className="card-size">{p.size}</p>
        </div>
        {showDescription && <p className="card-line">{p.line}</p>}
      </div>

      <div className="card-buy">
        <div className="card-price-row">
          <strong>{rupees(p.price)}</strong>
          {hasSavings && (
            <span className="card-compare">{rupees(p.compareAtPrice)}</span>
          )}
        </div>
        <AddToCart product={p} showIcon />
      </div>

      {quickOpen && (
        <QuickViewModal
          product={p}
          open={quickOpen}
          onClose={() => setQuickOpen(false)}
          returnFocusRef={triggerRef}
        />
      )}
    </article>
  );
}
