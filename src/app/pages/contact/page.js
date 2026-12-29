import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Get in Touch — Contact Us",
  description:
    "Contact MOREVA by phone, email, or WhatsApp for product questions, order support, or wholesale enquiries.",
  alternates: { canonical: "/pages/contact" },
};

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

export default function Contact() {
  const whatsappHref = `https://wa.me/${site.phone.replace(/\D/g, "")}`;
  const encodedAddress = encodeURIComponent(site.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

  return (
    <section className="wrap contact-page">
      <header className="contact-head">
        <h1>Get in Touch</h1>
        <p>We&rsquo;d love to hear from you.</p>
      </header>

      <div className="contact-grid">
        <div className="contact-details">
          <ul className="contact-links">
            <li>
              <a href={site.phoneHref}>
                <svg {...iconProps}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span>{site.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <svg {...iconProps}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <svg {...iconProps}>
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </li>
            <li className="contact-address-item">
              <svg {...iconProps}>
                <path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21Z" />
                <circle cx="12" cy="10.5" r="2" />
              </svg>
              <span>
                {site.company}, {site.address}
              </span>
            </li>
          </ul>

          <div className="contact-map-wrap">
            <iframe
              title="MOREVA farm location map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link contact-directions"
            >
              <svg {...iconProps}>
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="b2b-form-wrap contact-form-wrap">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
