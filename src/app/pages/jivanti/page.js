import Image from "next/image";
import WholesaleForm from "@/components/WholesaleForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Grow with Moreva — Wholesale",
  description:
    "Bulk botanical supply & business partnerships for Jivanti (Leptadenia reticulata) and Moringa from Sukrut Organic Agriculture.",
  alternates: { canonical: "/pages/jivanti" },
};

const steps = [
  "Share your required products and form.",
  "Include estimated quantity and delivery location.",
  "Receive current availability and a quote.",
];

export default function Jivanti() {
  return (
    <section className="wrap contact-page">
      <header className="contact-head">
        <h1>Grow with Moreva</h1>
        <p>Bulk botanical supply &amp; business partnerships.</p>
      </header>

      <div className="b2b-grid">
        <div className="b2b-info">
          <figure className="b2b-photo">
            <Image
              src="/images/jivanti.jpg"
              alt="Jivanti (Leptadenia reticulata) vine grown by Sukrut Organic Agriculture"
              width={899}
              height={1599}
              sizes="(max-width: 999px) 100vw, 45vw"
              priority
            />
            <figcaption>Jivanti by Sukrut</figcaption>
          </figure>

          <p className="b2b-summary">
            Supplied by {site.company}, we offer <i>Jivanti (Leptadenia reticulata)</i>{" "}
            and farm-grown <i>Moringa oleifera</i> for processing, formulation, or
            retail.
          </p>

          <ol className="b2b-steps">
            {steps.map((text, idx) => (
              <li key={text}>
                <span>0{idx + 1}</span>
                <span>{text}</span>
              </li>
            ))}
          </ol>

          <ul className="contact-links b2b-contact-links">
            <li>
              <a href={`mailto:${site.email}?subject=Wholesale%20Enquiry`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span>{site.phone}</span>
              </a>
            </li>
          </ul>
          <p className="b2b-fssai">FSSAI Lic. No. {site.fssai}</p>
        </div>

        <div className="b2b-form-wrap">
          <h2>Wholesale Enquiry</h2>
          <WholesaleForm />
        </div>
      </div>
    </section>
  );
}
