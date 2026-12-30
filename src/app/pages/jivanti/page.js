import Image from "next/image";
import WholesaleForm from "@/components/WholesaleForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Grow with MOREVA — Wholesale",
  description:
    "Bulk botanical supply & business partnerships for Jivanti (Leptadenia reticulata) and Moringa from Sukrut Organic Agriculture.",
  alternates: { canonical: "/pages/jivanti" },
};

const WHOLESALE_EMAIL = "Info@sukrutorganic.com";

const STEPS = [
  {
    text: "Share your required products and form.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    text: "Include estimated quantity and delivery location.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    text: "Receive current availability and a quote.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
];

export default function Jivanti() {
  return (
    <>
      {/* 1. Sage-green B2B Header */}
      <header className="jivanti-banner" aria-labelledby="jivanti-heading">
        <div className="wrap jivanti-banner-grid">
          <div className="jivanti-banner-copy">
            <span className="jivanti-accent" aria-hidden="true" />
            <h1 id="jivanti-heading">Grow with MOREVA</h1>
            <p className="jivanti-subtitle">
              Bulk botanical supply &amp; business partnerships.
            </p>
          </div>
          <figure className="jivanti-banner-media">
            <Image
              src="/images/jivanti.jpg"
              alt="Jivanti (Leptadenia reticulata) vine grown by Sukrut Organic Agriculture"
              width={899}
              height={1599}
              sizes="(max-width: 799px) 100vw, 42vw"
              priority
            />
            <figcaption>
              Jivanti by Sukrut
              <span className="jivanti-botanical">
                <i>Leptadenia reticulata</i>
              </span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* 2. Wholesale Enquiry Section (40:60) */}
      <section className="wrap jivanti-enquiry-section" aria-labelledby="jivanti-form-heading">
        <div className="jivanti-grid">
          <aside className="jivanti-info-panel">
            <h2>Wholesale Enquiries</h2>
            <p className="jivanti-summary">
              Supplied by {site.company}, we offer <i>Jivanti (Leptadenia reticulata)</i>{" "}
              and farm-grown <i>Moringa oleifera</i> for processing, formulation, or
              retail.
            </p>

            <h3 className="jivanti-steps-heading">How to Enquire</h3>
            <ul className="jivanti-steps">
              {STEPS.map((step) => (
                <li key={step.text}>
                  <span className="jivanti-step-icon">{step.icon}</span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ul>

            <div className="jivanti-contact-block">
              <a
                href={`mailto:${WHOLESALE_EMAIL}?subject=Wholesale%20Enquiry`}
                className="jivanti-email-link"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>{WHOLESALE_EMAIL}</span>
              </a>
              <p className="jivanti-fssai">FSSAI Lic. No. {site.fssai}</p>
            </div>
          </aside>

          <div className="jivanti-form-card">
            <h2 id="jivanti-form-heading">Wholesale Enquiry</h2>
            <WholesaleForm />
          </div>
        </div>
      </section>
    </>
  );
}
