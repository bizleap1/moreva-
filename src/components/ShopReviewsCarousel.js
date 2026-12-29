"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { reviews as defaultReviews } from "@/data/reviews";

export default function ShopReviewsCarousel({
  data = defaultReviews,
  activeCategory = "all",
}) {
  const viewportRef = useRef(null);
  const previewRefs = useRef({});
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [truncatedMap, setTruncatedMap] = useState({});
  const [selected, setSelected] = useState(null);

  const items = useMemo(() => {
    const all = Array.isArray(data?.items) ? data.items : [];
    if (activeCategory === "all") return all;
    const categoryHandles = new Set(
      products.filter((p) => p.category === activeCategory).map((p) => p.handle)
    );
    const matched = all.filter((r) => categoryHandles.has(r.productHandle));
    return matched.length > 0 ? matched : all;
  }, [data, activeCategory]);

  const updateScrollState = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 2);
    setCanNext(el.scrollLeft < maxScroll - 2);
  }, []);

  const measureTruncation = useCallback(() => {
    const next = {};
    for (const rev of items) {
      const p = previewRefs.current[rev.id];
      if (p) {
        next[rev.id] = p.scrollHeight > p.clientHeight + 1;
      }
    }
    setTruncatedMap(next);
  }, [items]);

  useEffect(() => {
    const el = viewportRef.current;
    if (el) el.scrollLeft = 0;
    updateScrollState();
    measureTruncation();
    window.addEventListener("resize", updateScrollState);
    window.addEventListener("resize", measureTruncation);
    return () => {
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("resize", measureTruncation);
    };
  }, [items, updateScrollState, measureTruncation]);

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

  if (items.length === 0) return null;

  const slideByOne = (dir) => {
    const el = viewportRef.current;
    if (!el) return;
    const card = el.querySelector(".shop-review-card");
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * step,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = viewportRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    el.classList.add("is-dragging");
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const el = viewportRef.current;
    if (!el) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const onPointerEnd = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    viewportRef.current?.classList.remove("is-dragging");
  };

  return (
    <section className="shop-reviews" aria-labelledby="shop-reviews-heading">
      <div className="wrap">
        <header className="shop-reviews-head">
          <h2 id="shop-reviews-heading">Hear from our customers</h2>
        </header>

        <div className="shop-reviews-stage">
          <button
            type="button"
            className="shop-carousel-btn shop-carousel-btn--prev"
            aria-label="Previous review"
            disabled={!canPrev}
            onClick={() => slideByOne(-1)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={viewportRef}
            className="shop-reviews-viewport"
            onScroll={updateScrollState}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onPointerLeave={onPointerEnd}
          >
            <div className="shop-reviews-track">
              {items.map((rev) => {
                const isTruncated = Boolean(truncatedMap[rev.id]);
                return (
                  <article key={rev.id} className="shop-review-card">
                    <div className="shop-review-top">
                      <div className="shop-review-header">
                        <span className="wall-quote-mark" aria-hidden="true">
                          &ldquo;
                        </span>
                        <div
                          className="wall-stars"
                          aria-label={`${rev.rating || 5} out of 5 stars`}
                        >
                          ★★★★★
                        </div>
                      </div>
                      <p
                        ref={(el) => {
                          if (el) previewRefs.current[rev.id] = el;
                        }}
                        className="shop-review-text"
                      >
                        {rev.quote}
                      </p>
                      {isTruncated && (
                        <button
                          type="button"
                          className="text-link shop-review-more"
                          onClick={() => {
                            if (!dragRef.current.moved) setSelected(rev);
                          }}
                        >
                          Read more
                        </button>
                      )}
                    </div>

                    <div className="shop-review-meta">
                      <strong className="wall-author">{rev.author}</strong>
                      {rev.productHandle ? (
                        <Link
                          href={`/products/${rev.productHandle}`}
                          className="wall-product-link"
                          onClick={(e) => {
                            if (dragRef.current.moved) e.preventDefault();
                          }}
                        >
                          {rev.productName || rev.product}
                        </Link>
                      ) : (
                        <span className="wall-product-link">{rev.product}</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="shop-carousel-btn shop-carousel-btn--next"
            aria-label="Next review"
            disabled={!canNext}
            onClick={() => slideByOne(1)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="wall-modal"
        aria-labelledby="shop-review-modal-author"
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
            <p id="shop-review-modal-author" className="wall-modal-author">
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
