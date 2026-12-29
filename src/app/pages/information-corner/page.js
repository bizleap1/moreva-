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
    <div className="wrap inner-page journal-page">
      <header className="inner-head">
        <h1>The Moreva Journal</h1>
        <p className="lead">
          Notes on moringa, our farm-to-product process, everyday wellness, and the
          MOREVA journey.
        </p>
      </header>

      <JournalClient articles={journalArticles} categories={journalCategories} />

      <section
        className="journal-faq-section"
        aria-labelledby="journal-faqs-heading"
      >
        <div className="faq-layout">
          <h2 id="journal-faqs-heading">Know More About Moringa</h2>
          <Faqs items={journalFaqs} />
          <div className="faq-support journal-faq-visual" aria-hidden="true">
            <img
              className="faq-sprig"
              src="/images/sprig.webp"
              alt=""
              width="140"
              height="208"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
