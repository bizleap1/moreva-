"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

export default function BrandStory() {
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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={visible ? "pale story-band is-visible" : "pale story-band"}
      aria-labelledby="brand-story-heading"
    >
      <div className="wrap section">
        <div className="story-band-layout">
          <figure className="story-band-portrait">
            <img
              src="/images/founders.webp"
              alt="The mother and daughter who run MOREVA, smiling together on their moringa farm"
              width="1148"
              height="862"
              loading="lazy"
            />
            <figcaption>
              The mother–daughter founders behind MOREVA on our farm in Vidisha.
            </figcaption>
          </figure>

          <div className="story-band-copy">
            <span className="story-band-kicker">Our Story</span>
            <h2 id="brand-story-heading">
              From Agriculture to <em>Everyday Wellness.</em>
            </h2>
            <span className="story-band-rule" aria-hidden="true" />
            <p className="story-band-lead">
              MOREVA is a mother-daughter entrepreneurial journey backed by {site.company}.
            </p>
            <p className="story-band-note">
              We sow our own seeds, selectively harvest leaves, dry them in our solar
              tunnel dryer, and mill and pack every batch in-house using a stainless steel
              multi mill.
            </p>

            <div className="story-band-photos">
              <figure>
                <img
                  src="/images/farm-rows.jpg"
                  alt="Cultivated moringa crop rows on the MOREVA farm in Vidisha, Madhya Pradesh"
                  width="768"
                  height="1024"
                  loading="lazy"
                />
                <figcaption>Our moringa farm in Vidisha, Madhya Pradesh.</figcaption>
              </figure>
              <figure>
                <img
                  src="/images/dryer.webp"
                  alt="Moringa leaves spread across the floor of the MOREVA solar tunnel dryer"
                  width="1788"
                  height="1340"
                  loading="lazy"
                />
                <figcaption>Leaves drying in our solar tunnel dryer.</figcaption>
              </figure>
            </div>

            <Link className="story-band-btn" href="/pages/about-us">
              <span>Discover Our Story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
