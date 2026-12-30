import Faqs from "@/components/Faqs";
import JournalClient from "@/components/JournalClient";
import { journalArticles, journalCategories, journalFaqs } from "@/data/journal";

export const metadata = {
  title: "The Moreva Journal",
  description:
    "Client-verified notes on moringa, farming and processing, everyday wellness, and the MOREVA journey.",
  alternates: { canonical: "/pages/information-corner" },
};

export default function Journal() {
  return (
    <>
      <header className="journal-hero-band">
        <div className="wrap journal-hero-inner">
          <div className="journal-hero-copy">
            <span className="journal-hero-accent" aria-hidden="true" />
            <h1>The MOREVA Journal</h1>
            <p className="lead">
              Notes on moringa, our farm-to-product process, everyday wellness, and the
              MOREVA journey.
            </p>
          </div>
        </div>
        <div className="journal-hero-leaf-wrap" aria-hidden="true">
          <img
            className="journal-hero-leaf"
            src="/images/sprig.webp"
            alt=""
            width="140"
            height="208"
          />
        </div>
      </header>

      <div className="wrap inner-page journal-page">
        <JournalClient articles={journalArticles} categories={journalCategories} />

        <section
          className="journal-faq-section"
          aria-labelledby="journal-faqs-heading"
        >
          <div className="journal-faq-layout">
            <div className="journal-faq-left">
              <h2 id="journal-faqs-heading">Know More About Moringa</h2>
              <img
                className="journal-faq-sprig"
                src="/images/sprig.webp"
                alt=""
                width="140"
                height="208"
                aria-hidden="true"
                loading="lazy"
              />
            </div>
            <Faqs items={journalFaqs} />
          </div>
        </section>
      </div>
    </>
  );
}
