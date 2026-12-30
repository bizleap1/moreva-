import Image from "next/image";
import Link from "next/link";
import ExploreJourneyClient from "@/components/ExploreJourneyClient";

export const metadata = {
  title: "Explore MOREVA — The Story Behind the Leaf",
  description:
    "MOREVA begins on our moringa farm in Vidisha, Madhya Pradesh, where a mother-daughter duo grows the leaf and makes every product from it.",
  alternates: { canonical: "/pages/explore-moreva" },
};

const STAGES = [
  {
    id: "grow",
    label: "Grow",
    heading: "Rooted in our own farm",
    summary: "We grow all of our moringa on our own farm in Vidisha.",
    detail:
      "We grow all the moringa used in MOREVA products ourselves. With around 183,000 trees, our farm is where our work with the leaf begins, long before it becomes powder or a tablet. Growing our own moringa keeps us directly involved in its cultivation and harvest, rather than starting our story with a purchased powder.",
    img: "/images/about/IMG-20250912-WA0054.jpg",
    width: 900,
    height: 1200,
    alt: "MOREVA moringa farm in Vidisha, Madhya Pradesh",
  },
  {
    id: "harvest",
    label: "Harvest",
    heading: "Selective leaf harvesting",
    summary: "Leaves are harvested and washed on the farm.",
    detail:
      "Growing our own moringa keeps us directly involved in its cultivation and harvest. Young, nutrient-rich leaves are selectively harvested and washed on the farm before moving straight into dehydration.",
    img: "/images/harvest.webp",
    width: 900,
    height: 1125,
    alt: "Fresh moringa leaves harvested by hand on the MOREVA farm",
  },
  {
    id: "dry",
    label: "Dry",
    heading: "Drying where we grow",
    summary: "Solar tunnel-dried on the farm, where the leaves are grown.",
    detail:
      "After harvesting and washing, our leaves are dried in a solar tunnel dryer on the farm. The covered tunnel uses sunlight to warm the air, while airflow carries moisture away from the leaves. The dried leaves then travel to our manufacturing unit for the next stage.",
    img: "/images/about/1_743275ec-e2a0-4d6f-94c7-9d31772a6d4d.jpg",
    width: 1200,
    height: 900,
    alt: "Moringa leaves inside the MOREVA solar tunnel dryer",
  },
  {
    id: "make",
    label: "Make",
    heading: "From dried leaf to finished product",
    summary:
      "Milled, sorted, pressed into tablets and packed at our own manufacturing unit.",
    detail:
      "At our own manufacturing unit, we process the dehydrated leaves using a multi-mill and sort the material into the particle sizes we need. We also make our tablets and package our finished products in-house. Growing, drying, milling, tablet-making and packing are connected parts of the same business.",
    img: "/images/category-bundles-lifestyle.jpg",
    width: 1024,
    height: 1024,
    alt: "MOREVA Moringa Powder pouch and Super Moringa Tablets bottle together",
    contain: true,
  },
];

const FARM_FACTS = [
  {
    value: "~183,000",
    label: "Moringa trees grown on our own farm in Vidisha, Madhya Pradesh",
  },
  {
    value: "Solar Tunnel",
    label: "Leaves washed and solar tunnel-dried directly on the farm",
  },
  {
    value: "In-House",
    label: "Multi-milled, sorted, pressed into tablets and packed at our own unit",
  },
];

const FORMATS = [
  {
    title: "Moringa Powder",
    ingredients: "One ingredient: moringa leaf powder.",
    description:
      "For people who enjoy adding moringa to food and drinks, from yoghurt and chaas to soups and everyday recipes.",
    href: "/products/moreva-moringa-powder-100g",
    cta: "Explore Powder",
    img: "/images/category-powder-lifestyle.jpg",
    alt: "MOREVA Moringa Powder 100g pouch",
  },
  {
    title: "Moringa Tablets",
    ingredients: "Made with moringa leaf powder, moringa gum and acacia gum.",
    description:
      "For people who prefer not to measure or mix powder: one tablet twice a day, after meals.",
    href: "/collections/products?category=tablets",
    cta: "Explore Tablets",
    img: "/images/category-tablets-lifestyle.jpg",
    alt: "MOREVA Super Moringa Tablets bottles",
  },
];

const MORE_LINKS = [
  {
    title: "Our Story",
    description: "Meet the story behind MOREVA.",
    href: "/pages/about-us",
  },
  {
    title: "Journal",
    description: "Learn more about moringa, botanicals and everyday routines.",
    href: "/pages/information-corner",
  },
  {
    title: "Jivanti",
    description: "Discover another botanical from the Sukrut portfolio.",
    href: "/pages/jivanti",
  },
];

export default function ExploreMorevaPage() {
  return (
    <>
      {/* 1. Hero Banner */}
      <section className="explore-hero" aria-labelledby="explore-hero-heading">
        <Image
          src="/images/farm-rows.jpg"
          fill
          priority
          sizes="100vw"
          alt="MOREVA moringa farm rows in Vidisha, Madhya Pradesh"
          className="explore-hero-bg"
        />
        <div className="explore-hero-scrim" aria-hidden="true" />
        <div className="wrap explore-hero-inner">
          <div className="explore-hero-copy">
            <span className="explore-hero-kicker">Vidisha, Madhya Pradesh</span>
            <h1 id="explore-hero-heading">The Story Behind the Leaf</h1>
            <p>
              MOREVA begins on our moringa farm in Vidisha, Madhya Pradesh, where a
              mother&ndash;daughter duo grows the leaf and makes every product from it.
            </p>
            <Link href="/collections/products" className="explore-hero-cta">
              Shop MOREVA
            </Link>
          </div>
        </div>
      </section>

      {/* 2. From Leaf to Life */}
      <ExploreJourneyClient stages={STAGES} />

      {/* 3. Rooted in Vidisha */}
      <section className="explore-facts-band" aria-labelledby="explore-facts-heading">
        <div className="wrap explore-section">
          <div className="explore-facts-head">
            <h2 id="explore-facts-heading">Rooted in Vidisha</h2>
            <p>
              Growing, drying, milling, tablet-making and packing are connected parts of
              the same business.
            </p>
          </div>
          <div className="explore-facts-grid">
            {FARM_FACTS.map((fact) => (
              <div key={fact.value} className="explore-fact">
                <span className="explore-fact-value">{fact.value}</span>
                <p>{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Two Formats. Clearly Stated Ingredients. */}
      <section className="explore-formats-section" aria-labelledby="explore-formats-heading">
        <div className="wrap explore-section">
          <header className="explore-center-head">
            <h2 id="explore-formats-heading">Moringa, Your Way</h2>
          </header>
          <div className="explore-formats-grid">
            {FORMATS.map((item) => (
              <article key={item.title} className="explore-format-card">
                <div className="explore-format-media">
                  <Image
                    src={item.img}
                    width={900}
                    height={675}
                    sizes="(max-width: 799px) 100vw, 46vw"
                    alt={item.alt}
                    loading="lazy"
                  />
                </div>
                <div className="explore-format-body">
                  <h3>{item.title}</h3>
                  <p className="explore-format-ingredients">{item.ingredients}</p>
                  <p className="explore-format-desc">{item.description}</p>
                  <Link href={item.href} className="explore-format-cta">
                    <span>{item.cta}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The People Behind MOREVA */}
      <section className="pale explore-people-section" aria-labelledby="explore-people-heading">
        <div className="wrap explore-section">
          <div className="explore-people-grid">
            <figure className="explore-people-media">
              <Image
                src="/images/founders.webp"
                width={1148}
                height={862}
                sizes="(max-width: 799px) 100vw, 46vw"
                alt="The mother and daughter behind MOREVA"
                loading="lazy"
              />
            </figure>
            <div className="explore-people-copy prose">
              <span className="about-kicker">Sukrut Organic Agriculture</span>
              <h2 id="explore-people-heading">The People Behind MOREVA</h2>
              <p>
                MOREVA is a mother&ndash;daughter undertaking from Sukrut Organic
                Agriculture, built around a shared commitment to agriculture and
                purposeful business. For us, owning the journey means staying involved
                in both the growing and the making. People, plants and purposeful business
                are the foundation of the company we are building.
              </p>
              <Link href="/pages/about-us" className="explore-outline-cta">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. There's More to Explore */}
      <section className="explore-more-section" aria-labelledby="explore-more-heading">
        <div className="wrap explore-section">
          <header className="explore-center-head">
            <h2 id="explore-more-heading">There&rsquo;s More to Explore</h2>
          </header>
          <div className="explore-more-grid">
            {MORE_LINKS.map((card) => (
              <Link key={card.href} href={card.href} className="explore-more-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="explore-more-arrow" aria-hidden="true">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Find Your Everyday Format */}
      <section className="explore-closing-section" aria-labelledby="explore-closing-heading">
        <div className="wrap explore-section explore-closing-inner">
          <h2 id="explore-closing-heading">Find Your Everyday Format</h2>
          <p>
            Choose powder for your kitchen, or tablets for convenience without mixing.
          </p>
          <Link href="/collections/products" className="explore-closing-cta">
            Shop MOREVA
          </Link>
        </div>
      </section>
    </>
  );
}
