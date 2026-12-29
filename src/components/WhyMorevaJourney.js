"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const stages = [
  {
    num: "01",
    title: "Rooted in agriculture",
    text: "A mother–daughter-led brand, growing our own moringa in Vidisha, Madhya Pradesh. Our connection to the leaf begins on the farm.",
    img: "/images/journey-farm.jpg",
    alt: "Hands tending fresh green moringa leaves on the MOREVA farm",
    width: 736,
    height: 1104,
  },
  {
    num: "02",
    title: "Thoughtful processing",
    text: "We harvest, wash and solar tunnel-dry our leaves on the farm, then mill, make tablets and package our products at our own manufacturing unit.",
    img: "/images/dryer.webp",
    alt: "Moringa leaves drying in the MOREVA solar tunnel dryer",
    width: 1788,
    height: 1340,
  },
  {
    num: "03",
    title: "Clear about what's inside",
    text: "Single-ingredient moringa leaf powder, or tablets made with moringa leaf powder, moringa gum and acacia gum.",
    img: "/images/powder-bowl.webp",
    alt: "Bright green MOREVA moringa leaf powder in a wooden bowl",
    width: 860,
    height: 862,
  },
  {
    num: "04",
    title: "Made for real routines",
    text: "Mix powder into yoghurt, chaas, soups or everyday recipes. Prefer no measuring or mixing? Choose tablets.",
    img: "/images/category-powder-lifestyle.jpg",
    alt: "Glass of prepared MOREVA moringa drink on a sunlit table",
    width: 1024,
    height: 1024,
    imgClass: "journey-img-drink",
  },
];

export default function WhyMorevaJourney() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={visible ? "journey-section is-visible" : "journey-section"}
      aria-labelledby="journey-heading"
    >
      <img
        className="journey-sprig journey-sprig--tr"
        src="/images/sprig.webp"
        alt=""
        width="140"
        height="208"
        aria-hidden="true"
        loading="lazy"
      />
      <img
        className="journey-sprig journey-sprig--bl"
        src="/images/sprig.webp"
        alt=""
        width="140"
        height="208"
        aria-hidden="true"
        loading="lazy"
      />

      <div className="wrap section journey-inner">
        <header className="sec-head journey-head">
        <span className="journey-kicker">Why MOREVA</span>
        <h2 id="journey-heading">From our farm to your daily routine.</h2>
      </header>

      <div className="journey-track-wrap">
        <svg
          className="journey-connector"
          viewBox="0 0 1000 84"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 125 42 C 205 6, 295 6, 375 42 C 455 78, 545 78, 625 42 C 705 6, 795 6, 875 42"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
        </svg>

        <ol className="journey-grid">
          {stages.map((stage, i) => (
            <li
              key={stage.num}
              className="journey-stage"
              style={{ "--stage-index": i }}
            >
              <div className="journey-media">
                <div className="journey-circle">
                  <Image
                    src={stage.img}
                    width={stage.width}
                    height={stage.height}
                    sizes="(max-width: 799px) 72px, 156px"
                    alt={stage.alt}
                    className={stage.imgClass}
                    loading="lazy"
                  />
                </div>
                <span className="journey-num">{stage.num}</span>
              </div>
              <div className="journey-copy">
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="journey-cta-row">
        <Link href="/collections/products" className="journey-cta">
          Explore MOREVA
        </Link>
      </div>
      </div>
    </section>
  );
}
