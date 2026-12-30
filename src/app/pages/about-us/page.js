import Image from "next/image";
import Link from "next/link";
import { FarmBeginGallery, WhatMakesDifferent } from "@/components/AboutClient";
import { site } from "@/data/site";

export const metadata = {
  title: "Our Story",
  description:
    "From Agriculture to Everyday Wellness. The mother-daughter journey behind MOREVA and Sukrut Organic Agriculture Private Limited.",
  alternates: { canonical: "/pages/about-us" },
};

const PILLARS = [
  {
    title: "Our Story",
    text: "Born from agriculture, MOREVA is built around the belief that nature holds meaningful value when cultivated and processed with care.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
  {
    title: "Our Philosophy",
    text: "At Sukrut, goodness is a way of doing things — responsible cultivation, mindful processing, transparency, and respect for nature. Purity, potency and purpose.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    title: "Our Promise",
    text: "With MOREVA, we want wellness to feel simple, practical and honest — products that fit into your everyday routine while staying rooted in nature.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5 9.5 17 19 7.5" />
      </svg>
    ),
  },
];

const JOURNEY = [
  {
    step: "01",
    tabLabel: "Our Farm",
    title: "Seed-to-Product Ownership",
    text: `Backed by ${site.company}, we own and manage our Vidisha moringa farm—handling sowing, cultivation, harvesting, washing, dehydration, milling, processing, and packaging ourselves.`,
    img: "/images/about/IMG-20250912-WA0054.jpg",
    width: 900,
    height: 1200,
    alt: "Cultivated moringa crop rows on the MOREVA farm in Vidisha",
  },
  {
    step: "02",
    tabLabel: "Harvesting",
    title: "Selective Leaf Harvesting",
    text: "Instead of breaking entire branches and processing them together, we selectively harvest the leaves themselves, avoiding stems and branches during harvesting.",
    img: "/images/harvest.webp",
    width: 1200,
    height: 675,
    alt: "Selective hand harvesting of fresh moringa leaves",
  },
  {
    step: "03",
    tabLabel: "Organic Conversion",
    title: "Organic Conversion Journey",
    text: "Our farm is currently in its second year of organic conversion, so we do not claim certified organic status. We prepare naturally sourced farm inputs as part of our cultivation approach.",
    img: "/images/about/IMG-20250912-WA0041.jpg",
    width: 900,
    height: 1200,
    alt: "Drip irrigation and moringa seedlings on the MOREVA farm",
  },
  {
    step: "04",
    tabLabel: "Solar Drying",
    title: "Solar Tunnel Drying",
    text: "We dehydrate moringa leaves in a controlled solar tunnel dryer on the farm rather than relying on open-air drying.",
    img: "/images/about/1_743275ec-e2a0-4d6f-94c7-9d31772a6d4d.jpg",
    width: 1200,
    height: 900,
    alt: "Moringa leaves drying inside the MOREVA solar tunnel dryer",
  },
  {
    step: "05",
    tabLabel: "Milling",
    title: "Stainless Steel Multi Mill",
    text: "For milling dried moringa leaves into powder, we use a stainless steel multi mill rather than a conventional pulverizer.",
    img: "/images/powder-bowl.webp",
    width: 860,
    height: 862,
    alt: "Finely milled green MOREVA moringa leaf powder",
  },
  {
    step: "06",
    tabLabel: "Quality",
    title: "Hands-On Quality Approach",
    text: "We manage cultivation and processing directly. Internal laboratory reports without batch identification are not used as public-facing marketing proof.",
    img: "/images/founders.webp",
    width: 1148,
    height: 862,
    alt: "MOREVA mother-daughter founders on their Vidisha farm",
  },
  {
    step: "07",
    tabLabel: "Traceability",
    title: "Developing Traceability Practices",
    text: "Our direct farm-to-processing connection supports our work toward structured traceability practices, without claiming an established batch-level traceability system today.",
    img: "/images/farm-rows.jpg",
    width: 768,
    height: 1024,
    alt: "Moringa cultivation rows on the MOREVA farm",
  },
];

const FARM_GALLERY = [
  {
    src: "/images/about/IMG-20250912-WA0054.jpg",
    width: 900,
    height: 1200,
    alt: "MOREVA farm landscape in Vidisha, Madhya Pradesh",
  },
  {
    src: "/images/about/5.jpg",
    width: 900,
    height: 1200,
    alt: "Moringa seedling emerging in Vidisha soil",
  },
  {
    src: "/images/about/4.jpg",
    width: 1200,
    height: 900,
    alt: "Young moringa leaves growing in red soil",
  },
  {
    src: "/images/about/IMG-20250912-WA0041.jpg",
    width: 900,
    height: 1200,
    alt: "Cultivation and drip irrigation on the MOREVA farm",
  },
  {
    src: "/images/about/2_1a96f90c-6ea4-4016-a579-0f0319a4dcbe.jpg",
    width: 675,
    height: 1200,
    alt: "Moringa tree on the MOREVA farm",
  },
  {
    src: "/images/about/1_743275ec-e2a0-4d6f-94c7-9d31772a6d4d.jpg",
    width: 1200,
    height: 900,
    alt: "Moringa leaves inside the MOREVA solar tunnel dryer",
  },
];

export default function About() {
  return (
    <>
      {/* 1. Founders' Story */}
      <section className="wrap about-section about-hero-section" aria-labelledby="about-story-heading">
        <div className="about-founders-grid">
          <div className="about-founders-collage">
            <figure className="about-portrait-main">
              <Image
                src="/images/founders.webp"
                width={1148}
                height={862}
                sizes="(max-width: 799px) 100vw, 46vw"
                alt="The mother and daughter who run MOREVA on their moringa farm"
                priority
              />
            </figure>
            <div className="about-portrait-pair">
              <figure className="about-portrait-sub">
                <Image
                  src="/images/about/moreva-founder-mother.jpg"
                  width={900}
                  height={1125}
                  sizes="(max-width: 799px) 44vw, 180px"
                  alt="Co-founder of MOREVA"
                  priority
                />
              </figure>
              <figure className="about-portrait-sub about-portrait-stagger">
                <Image
                  src="/images/about/moreva-founder-daughter.jpg"
                  width={900}
                  height={1125}
                  sizes="(max-width: 799px) 44vw, 180px"
                  alt="Co-founder of MOREVA"
                  priority
                />
              </figure>
            </div>
          </div>

          <div className="about-founders-intro prose">
            <span className="about-kicker">Our Story</span>
            <h1 id="about-story-heading">From Agriculture to Everyday Wellness</h1>
            <p className="lead">
              MOREVA was born from a journey that began in agriculture, backed by{" "}
              {site.company}, with a vision bigger than farming alone.
            </p>
          </div>
        </div>

        <div className="about-founders-editorial">
          <div className="prose">
            <h2>A mother-daughter entrepreneurial journey</h2>
            <p>
              Moringa stood out to us for its long history of use, versatility, and
              relevance in everyday nutrition and wellness. Rather than selling moringa
              as a raw agricultural commodity, we chose to sow our own seeds, build our
              own processes, and stay involved from harvesting and washing to
              dehydration, milling, processing, and packaging.
            </p>
          </div>
          <div className="prose">
            <h2>Connected to our origins</h2>
            <p>
              Turning an agricultural vision into a consumer brand has meant learning,
              building infrastructure, and making thoughtful decisions together. Today,
              we are focused on strengthening our agricultural practices, developing our
              products, and earning consumer trust through honest, transparent
              communication.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Story, Philosophy & Promise */}
      <section className="about-pillars-band" aria-label="Our Story, Philosophy and Promise">
        <div className="wrap about-section">
          <div className="about-pillars-grid">
            {PILLARS.map((item) => (
              <div key={item.title} className="about-pillar">
                <span className="about-pillar-icon">{item.icon}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What Makes MOREVA Different? */}
      <WhatMakesDifferent items={JOURNEY} />

      {/* 4. Our Inspiration */}
      <section className="pale about-inspiration-band" aria-labelledby="about-inspiration-heading">
        <div className="wrap about-section">
          <div className="about-inspiration-grid">
            <figure className="about-inspiration-photo">
              <Image
                src="/images/about/Guruji_Pic_2.jpg"
                width={900}
                height={1100}
                sizes="(max-width: 799px) 100vw, 35vw"
                alt="Mr. Rameshchandra L. Joshi, mentor and guiding light behind MOREVA"
                loading="lazy"
              />
            </figure>

            <div className="about-inspiration-copy prose">
              <span className="about-kicker">Our Inspiration</span>
              <h2 id="about-inspiration-heading">Mr. Rameshchandra L. Joshi</h2>
              <p>
                At the heart of MOREVA&rsquo;s journey stands our mentor and Guru, Mr.
                Rameshchandra L. Joshi, whose wisdom and guidance illuminate our path.
              </p>
              <p>
                A distinguished scholar with M.Sc. in Experimental Biology (1971) with
                Distinction, University 2nd position, he contributed to research on
                semi-arid zone plants and served in the Public Health Department until
                his retirement in 2006. Post-retirement, he devoted himself to medicinal
                plant cultivation, conservation, and farmer empowerment — creating
                awareness, building communities, and promoting sustainable practices.
              </p>
              <p>
                With deep gratitude, we follow his path, carrying forward his vision of
                blending science, sustainability, and wellness rooted in integrity and
                service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Where MOREVA Begins */}
      <section className="wrap about-section about-begins-section" aria-labelledby="about-begins-heading">
        <header className="sec-head about-begins-head">
          <h2 id="about-begins-heading">Where MOREVA Begins</h2>
          <p className="lead">
            Every MOREVA journey begins at the farm. We grow with care, work closely
            with the land, and stay connected to every stage of cultivation.
          </p>
        </header>

        <FarmBeginGallery photos={FARM_GALLERY} />
      </section>

      {/* 6. From Leaf to Life */}
      <section className="about-closing-section" aria-labelledby="about-closing-heading">
        <img
          className="about-closing-sprig"
          src="/images/sprig.webp"
          alt=""
          width="140"
          height="208"
          aria-hidden="true"
          loading="lazy"
        />
        <div className="wrap about-section about-closing-inner">
          <h2 id="about-closing-heading">From Leaf to Life</h2>
          <p>
            From cultivation to processing, we believe every step matters. Our aim is
            simple: to preserve the natural goodness of moringa while making it easier
            to bring into your everyday routine.
          </p>
          <p className="about-closing-tagline">
            Grown with care. Crafted with purpose. Made for everyday wellness.
          </p>
          <div className="about-closing-actions">
            <Link href="/collections/products" className="about-closing-cta">
              Shop MOREVA
            </Link>
            <Link href="/pages/explore-moreva" className="about-closing-cta-secondary">
              Explore MOREVA
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
