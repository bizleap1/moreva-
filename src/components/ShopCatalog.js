"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import ShopMoreThanProduct from "./ShopMoreThanProduct";
import ShopReviewsCarousel from "./ShopReviewsCarousel";

const iconProps = {
  width: 17,
  height: 17,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const HIGHLIGHTS = [
  {
    label: "Plant-based",
    icon: (
      <svg {...iconProps}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    label: "Own Farm Grown",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
  {
    label: "Solar-Dried",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.41M7.05 16.95l-1.41 1.41" />
      </svg>
    ),
  },
];

const BANNER_META = {
  all: {
    heading: "Shop MOREVA",
    description: "Pure moringa. Thoughtfully made for your everyday routine.",
  },
  powder: {
    heading: "Moringa Powder",
    description: "One ingredient. Moringa oleifera leaf powder, grown and milled in-house.",
  },
  tablets: {
    heading: "Moringa Tablets",
    description: "Moringa leaf tablets in convenient packs for your everyday routine. Choose the 60-tablet starter pack or the larger 120-tablet pack.",
  },
  bundles: {
    heading: "Bundles",
    description: "Powder for the kitchen, tablets for busy days. Pair formats or stock up for your routine.",
  },
};

const CATEGORY_ORDER = [
  {
    key: "powder",
    label: "Moringa Powder",
    icon: (
      <svg {...iconProps}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    key: "tablets",
    label: "Moringa Tablets",
    icon: (
      <svg {...iconProps}>
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
  },
  {
    key: "bundles",
    label: "Bundles",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
        <path d="M3 7l9 5 9-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
];

const ALL_FILTER = {
  key: "all",
  label: "All Products",
  icon: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
};

function normalizeCategory(cat) {
  return cat === "powder" || cat === "tablets" || cat === "bundles" ? cat : "all";
}

export default function ShopCatalog({ products = [], initialCategory = "all" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(
    normalizeCategory(urlCategory || initialCategory)
  );

  useEffect(() => {
    setActiveCategory(normalizeCategory(urlCategory || initialCategory));
  }, [urlCategory, initialCategory]);

  const handleSelectCategory = (key) => {
    const next = normalizeCategory(key);
    setActiveCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const availableFilters = useMemo(() => {
    const present = new Set(products.map((p) => p.category).filter(Boolean));
    const cats = CATEGORY_ORDER.filter((c) => present.has(c.key));
    return [ALL_FILTER, ...cats];
  }, [products]);

  const singles = useMemo(
    () => products.filter((p) => p.category !== "bundles"),
    [products]
  );

  const bundles = useMemo(
    () => products.filter((p) => p.category === "bundles"),
    [products]
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const activeMeta = BANNER_META[activeCategory] || BANNER_META.all;

  return (
    <>
      <section className="shop-banner" aria-label={activeMeta.heading}>
        <img
          className="shop-banner-sprig"
          src="/images/sprig.webp"
          alt=""
          width="140"
          height="208"
          aria-hidden="true"
        />

        <div className="shop-banner-visual" aria-hidden="true">
          <Image
            src="/images/shop-bowl.jpg"
            width={1051}
            height={467}
            sizes="(max-width: 799px) 100vw, 58vw"
            alt=""
            priority
          />
        </div>

        <div className="wrap shop-banner-inner">
          <div className="shop-banner-copy">
            <h1>{activeMeta.heading}</h1>
            <p className="shop-banner-lead">{activeMeta.description}</p>
            <ul className="shop-banner-highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item.label}>
                  <span className="shop-banner-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap shop-page">
        {availableFilters.length > 1 && (
          <div className="shop-filters" role="group" aria-label="Product categories">
            {availableFilters.map((filter) => {
              const isActive = activeCategory === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  className={isActive ? "shop-filter is-active" : "shop-filter"}
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(filter.key)}
                >
                  {filter.icon}
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {activeCategory === "all" ? (
          <>
            {singles.length > 0 && (
              <div className="cards">
                {singles.map((product) => (
                  <ProductCard
                    key={product.handle}
                    product={product}
                    showDescription={false}
                  />
                ))}
              </div>
            )}
            {bundles.length > 0 && (
              <>
                <h2 className="sub-heading shop-sub-heading">Wellness Bundles</h2>
                <div className="cards">
                  {bundles.map((product) => (
                    <ProductCard
                      key={product.handle}
                      product={product}
                      showDescription={false}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="cards">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.handle}
                product={product}
                showDescription={false}
              />
            ))}
          </div>
        )}
      </section>

      <ShopMoreThanProduct />
      <ShopReviewsCarousel activeCategory={activeCategory} />
    </>
  );
}
