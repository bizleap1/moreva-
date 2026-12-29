"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function WhatMakesDifferent({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] || items[0];

  return (
    <section className="about-diff-section" aria-labelledby="about-diff-heading">
      <div className="wrap section">
        <header className="sec-head about-diff-head">
          <h2 id="about-diff-heading">What Makes MOREVA Different?</h2>
        </header>

        <div className="about-diff-grid">
          <div className="about-diff-media" aria-hidden="true">
            {items.map((item, idx) => (
              <div
                key={item.step}
                className={
                  idx === activeIndex
                    ? "about-diff-frame is-active"
                    : "about-diff-frame"
                }
              >
                <Image
                  src={item.img}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 799px) 100vw, 44vw"
                  alt=""
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>

          <div className="about-diff-list">
            {items.map((item, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={item.step}
                  className={
                    isOpen ? "about-diff-item is-open" : "about-diff-item"
                  }
                >
                  <h3 className="faq-heading">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span>{item.title}</span>
                      <svg
                        className="faq-chevron"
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </h3>

                  <div className="faq-panel" aria-hidden={!isOpen}>
                    <div className="faq-panel-inner">
                      <div className="about-diff-mobile-img">
                        <Image
                          src={item.img}
                          width={item.width}
                          height={item.height}
                          sizes="92vw"
                          alt={item.alt}
                          loading="lazy"
                        />
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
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

  const [lead, sup1, sup2, ...bottomRow] = photos;

  return (
    <>
      <div className="about-begins-grid">
        <div className="about-begins-top">
          <button
            type="button"
            className="about-photo-btn about-photo-lead"
            onClick={() => setSelected(lead)}
            aria-label={`View ${lead.alt}`}
          >
            <Image
              src={lead.src}
              width={lead.width}
              height={lead.height}
              sizes="(max-width: 799px) 100vw, 64vw"
              alt={lead.alt}
              loading="lazy"
            />
          </button>

          <div className="about-begins-stack">
            {[sup1, sup2].map((p) => (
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
                  sizes="(max-width: 799px) 50vw, 30vw"
                  alt={p.alt}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="about-begins-bottom">
          {bottomRow.map((p) => (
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
                sizes="(max-width: 799px) 100vw, 32vw"
                alt={p.alt}
                loading="lazy"
              />
            </button>
          ))}
        </div>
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
