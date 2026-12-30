import Image from "next/image";
import Link from "next/link";
import { reviews } from "@/data/reviews";

export default function MorevaWayBento() {
  return (
    <section className="forest bento-section" aria-labelledby="bento-heading">
      <div className="wrap section">
        <header className="sec-head bento-head">
          <h2 id="bento-heading">The MOREVA way</h2>
        </header>

        <div className="bento-grid">
          <div className="bento-photo">
            <Image
              src="/images/moreva-way-farm.jpg"
              width={1400}
              height={1050}
              sizes="(max-width: 999px) 100vw, 46vw"
              alt="Cultivated moringa crop rows on the MOREVA farm in Vidisha, Madhya Pradesh"
              loading="lazy"
            />
          </div>

          <div className="bento-right">
            <div className="bento-upper">
              <a href="#wall-of-love" className="bento-card bento-rating">
                <div className="bento-rating-top">
                  <strong className="bento-score">{reviews.rating.toFixed(1)}</strong>
                  <div className="bento-rating-meta">
                    <span className="bento-stars" aria-label={`${reviews.rating.toFixed(1)} out of 5 stars`}>
                      ★★★★★
                    </span>
                    <span className="bento-rating-sub">
                      Based on {reviews.total} customer reviews
                    </span>
                  </div>
                </div>
                <span className="bento-card-link">
                  <span>Read Reviews</span>
                  <span className="bento-arrow" aria-hidden="true">→</span>
                </span>
              </a>

              <Link href="/pages/information-corner" className="bento-card bento-journal">
                <div>
                  <span className="bento-kicker">Journal</span>
                  <h3>Notes on moringa &amp; our process</h3>
                </div>
                <span className="bento-card-link bento-journal-cta">
                  <span>Read Journal</span>
                  <span className="bento-arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </div>

            <div className="bento-card bento-assist">
              <div>
                <h3>Not sure where to start?</h3>
                <p>
                  Tell us about your routine and we&rsquo;ll help you pick the right pack.
                </p>
              </div>
              <div className="bento-assist-actions">
                <Link href="/collections/products" className="bento-btn-primary">
                  Shop Now
                </Link>
                <Link href="/pages/contact" className="bento-btn-outline">
                  Contact Us
                </Link>
              </div>
              <Link href="/pages/explore-moreva" className="text-link bento-explore-link">
                <span>Explore MOREVA</span>
                <span className="bento-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
