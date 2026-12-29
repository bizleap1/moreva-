"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { reviews as defaultReviews } from "@/data/reviews";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function WallOfLove({ data = defaultReviews }) {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (selected && !d.open) {
      d.showModal();
      closeRef.current?.focus();
    } else if (!selected && d.open) {
      d.close();
    }
    document.documentElement.style.overflow = selected ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [selected]);

  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return null;
  }

  const visibleItems = showAll ? data.items : data.items.slice(0, 3);

  return (
    <section
      className="wrap section wall-section"
      id="wall-of-love"
      aria-labelledby="wall-heading"
    >
      <header className="sec-head wall-head">
        <h2 id="wall-heading">Wall of Love</h2>
      </header>

      <div className="wall-grid">
        {visibleItems.map((rev, idx) => (
          <article
            key={rev.id}
            className={idx >= 2 && !showAll ? "wall-card wall-card--desktop-only" : "wall-card"}
          >
            <div>
              <div className="wall-card-top">
                <span className="wall-quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <div className="wall-stars" aria-label={`${rev.rating || 5} out of 5 stars`}>
                  ★★★★★
                </div>
              </div>
              <p className="wall-preview">{rev.quote}</p>
            </div>

            <div className="wall-footer">
              <div className="wall-author-row">
                <span className="wall-initials" aria-hidden="true">
                  {getInitials(rev.author)}
                </span>
                <div>
                  <strong className="wall-author">{rev.author}</strong>
                  {rev.productHandle ? (
                    <Link
                      href={`/products/${rev.productHandle}`}
                      className="wall-product-link"
                    >
                      {rev.productName || rev.product}
                    </Link>
                  ) : (
                    <span className="wall-product-link">{rev.product}</span>
                  )}
                </div>
              </div>
              <button
                type="button"
                className="text-link wall-read-more"
                onClick={() => setSelected(rev)}
              >
                Read Review
              </button>
            </div>
          </article>
        ))}
      </div>

      {data.items.length > 3 && (
        <div className="wall-actions">
          <button
            type="button"
            className="text-link wall-view-all"
            onClick={() => setShowAll((s) => !s)}
          >
            {showAll ? "Show Fewer Reviews" : "View All Reviews"}
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="wall-modal"
        aria-labelledby="wall-modal-author"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
      >
        {selected && (
          <div className="wall-modal-inner">
            <div className="wall-modal-top">
              <div className="wall-stars" aria-label={`${selected.rating || 5} out of 5 stars`}>
                ★★★★★
              </div>
              <button
                ref={closeRef}
                type="button"
                className="text-link"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
            <blockquote className="wall-modal-quote">
              <p>{selected.quote}</p>
            </blockquote>
            <p id="wall-modal-author" className="wall-modal-author">
              <strong>{selected.author}</strong>
              {selected.date && <span> · {selected.date}</span>}
              {selected.productHandle && (
                <>
                  {" · "}
                  <Link
                    href={`/products/${selected.productHandle}`}
                    className="text-link"
                    onClick={() => setSelected(null)}
                  >
                    {selected.productName || selected.product}
                  </Link>
                </>
              )}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
