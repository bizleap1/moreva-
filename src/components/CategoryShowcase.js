import Image from "next/image";
import Link from "next/link";
import { products, rupees } from "@/data/products";

const iconProps = {
  width: 21,
  height: 21,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.55,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const features = [
  {
    label: "Clear ingredients",
    icon: (
      <svg {...iconProps}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    label: "Plant-based",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
  {
    label: "Grown on our farm",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    ),
  },
];

function minPriceFor(category) {
  const prices = products
    .filter((p) => p.category === category)
    .map((p) => p.price);
  return prices.length > 0 ? Math.min(...prices) : 0;
}

export default function CategoryShowcase() {
  const cards = [
    {
      title: "Moringa Powder",
      cta: "Explore Powder",
      from: minPriceFor("powder"),
      href: "/collections/products?category=powder",
      tone: "sage",
      img: {
        src: "/images/category-powder-lifestyle.jpg",
        width: 1024,
        height: 1024,
        alt: "MOREVA Moringa Powder 100g pouch in a sunlit kitchen",
      },
    },
    {
      title: "Moringa Tablets",
      cta: "Explore Tablets",
      from: minPriceFor("tablets"),
      href: "/collections/products?category=tablets",
      tone: "cream",
      img: {
        src: "/images/category-tablets-lifestyle.jpg",
        width: 1024,
        height: 1024,
        alt: "MOREVA Super Moringa Tablets 60-tablet bottle in a sunlit kitchen",
      },
    },
    {
      title: "Bundles",
      cta: "Explore Bundles",
      from: minPriceFor("bundles"),
      href: "/collections/products?category=bundles",
      tone: "gold",
      img: {
        src: "/images/category-bundles-lifestyle.jpg",
        width: 1024,
        height: 1024,
        alt: "MOREVA Daily Start bundle with Moringa Powder 100g pouch and Super Moringa Tablets 60-tablet bottle in a sunlit kitchen",
      },
    },
  ];

  return (
    <section className="wrap section showcase-section" id="shop" aria-labelledby="showcase-heading">
      <div className="showcase-layout">
        <div className="showcase-intro">
          <h2 id="showcase-heading">Clean moringa, made simple for every day.</h2>
          <ul className="showcase-features">
            {features.map((item) => (
              <li key={item.label}>
                <span className="showcase-feat-icon">{item.icon}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="showcase-cards">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`showcase-card showcase-card--${card.tone}`}
            >
              <div className="showcase-card-copy">
                <h3>{card.title}</h3>
                <p className="showcase-price">from {rupees(card.from)}</p>
              </div>

              <div className="showcase-card-media">
                <Image
                  src={card.img.src}
                  width={card.img.width}
                  height={card.img.height}
                  sizes="(max-width: 799px) 100vw, 24vw"
                  alt={card.img.alt}
                  className="showcase-img-primary"
                />
                <span className="showcase-cta" aria-hidden="true">
                  <span className="showcase-cta-arrow">→</span>
                  <span className="showcase-cta-label">{card.cta}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
