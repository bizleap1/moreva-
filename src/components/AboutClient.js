"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function WhatMakesDifferent({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;
  const activeItem = items[activeIndex] || items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="about-diff-section" aria-labelledby="about-diff-heading">
      <div className="about-diff-wrap">
        <header className="about-diff-head">
          <h2 id="about-diff-heading">What Makes MOREVA Different?</h2>
        </header>

        <div className="about-tabs-bar" role="tablist" aria-label="What makes MOREVA different">
          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                id={`about-tab-${idx}`}
                aria-selected={isActive}
                aria-controls={`about-tabpanel-${idx}`}
                className={isActive ? "about-tab is-active" : "about-tab"}
                onClick={() => setActiveIndex(idx)}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          key={activeItem.step}
          id={`about-tabpanel-${activeIndex}`}
          role="tabpanel"
          aria-labelledby={`about-tab-${activeIndex}`}
          className="about-tab-panel"
        >
          <div className="about-tab-media">
            <Image
              src={activeItem.img}
              width={activeItem.width}
              height={activeItem.height}
              sizes="(max-width: 799px) 100vw, 48vw"
              alt={activeItem.alt}
              priority={activeIndex === 0}
            />
          </div>
          <div className="about-tab-copy">
            <span className="about-kicker">
              {activeItem.step} · {activeItem.tabLabel}
            </span>
            <h3>{activeItem.title}</h3>
            <p>{activeItem.text}</p>
            <div className="about-tab-nav">
              <button
                type="button"
                className="about-tab-arrow"
                aria-label="Previous step"
                onClick={handlePrev}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="about-tab-counter">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                className="about-tab-arrow"
                aria-label="Next step"
                onClick={handleNext}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FarmBeginGallery({ photos = [] }) {
  const [selected, setSelected] = useState(null);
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

  if (photos.length < 6) return null;

  return (
    <>
      <div className="about-begins-grid">
        {photos.map((p) => (
          <button
            key={p.src}
            type="button"
            className="about-photo-btn"
            onClick={() => setSelected(p)}
            aria-label={`View ${p.alt}`}
          >
            <Image
              src={p.src}
              width={p.width}
              height={p.height}
              sizes="(max-width: 1024px) 48vw, 31vw"
              alt={p.alt}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="pdp-lightbox"
        aria-label={selected ? selected.alt : "Farm photograph"}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
      >
        {selected && (
          <>
            <div className="pdp-lightbox-bar">
              <span className="pdp-lightbox-hint">{selected.alt}</span>
              <button
                ref={closeRef}
                type="button"
                className="pdp-lightbox-close"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
            <div className="pdp-lightbox-stage">
              <img src={selected.src} alt={selected.alt} />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
