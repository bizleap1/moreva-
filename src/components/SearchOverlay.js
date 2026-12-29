"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PACKS, products, rupees } from "@/data/products";

// Prepared for future Neon database / REST API search (/api/products?q=...)
function filterProducts(list, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  return list.filter((p) =>
    `${p.name} ${p.size} ${p.line} ${p.category || ""}`
      .toLowerCase()
      .includes(q)
  );
}

export default function SearchOverlay({
  open,
  onClose,
  returnFocusRef,
  items = products,
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;

    if (open && !d.open) {
      d.showModal();
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && d.open) {
      d.close();
      returnFocusRef?.current?.focus();
    }

    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open, returnFocusRef]);

  const results = useMemo(() => filterProducts(items, query), [items, query]);
  const hasQuery = query.trim().length > 0;

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-label="Search products"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="search-inner">
        <div className="search-bar">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button
            type="button"
            className="text-link search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            Close
          </button>
        </div>

        <div className="search-results" aria-live="polite">
          {!hasQuery ? (
            <p className="search-hint">
              Search by product name or pack size (e.g., Powder, Tablets, 100 g).
            </p>
          ) : results.length === 0 ? (
            <p className="search-empty">
              No products found for &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <ul className="search-list">
              {results.map((p) => (
                <li key={p.handle}>
                  <Link
                    href={`/products/${p.handle}`}
                    className="search-result-row"
                    onClick={onClose}
                  >
                    <span className="search-thumb">
                      <img
                        src={PACKS[p.packs[0]].src}
                        width={PACKS[p.packs[0]].width}
                        height={PACKS[p.packs[0]].height}
                        alt=""
                      />
                    </span>
                    <span className="search-meta">
                      <strong>{p.name}</strong>
                      <span>{p.size}</span>
                    </span>
                    <strong className="search-price">{rupees(p.price)}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
