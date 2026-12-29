"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PACKS, products, rupees } from "@/data/products";
import { reviews as communityReviews } from "@/data/reviews";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";
import Faqs from "./Faqs";
import { LIFESTYLE_BY_HANDLE } from "./ProductCard";
import QuickViewModal from "./QuickViewModal";
import ShopReviewsCarousel from "./ShopReviewsCarousel";

const CORE_PACK_HANDLES = [
  "moreva-moringa-powder-100g",
  "moreva-super-moringa-tablets-60",
  "moreva-super-moringa-tablets-120",
];

const WHY_MOREVA = [
  {
    title: "Own-Farm Cultivation",
    text: "Grown on our family farm in Vidisha, Madhya Pradesh.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
  {
    title: "Selective Harvesting",
    text: "Leaves are selectively harvested without stems or branches.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    title: "Solar Tunnel Drying",
    text: "Dehydrated in a controlled solar tunnel dryer on the farm.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.41M7.05 16.95l-1.41 1.41" />
      </svg>
    ),
  },
  {
    title: "In-House Processing",
    text: "Milled in a stainless steel multi mill and packed in our unit.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 4l9 6.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M9.5 20v-5.5h5V20" />
      </svg>
    ),
  },
];

const WHY_MOREVA_TABLETS = [
  {
    title: "Made from moringa leaf",
    text: "Formulated with moringa leaf powder, moringa gum and acacia gum.",
    icon: WHY_MOREVA[1].icon,
  },
  {
    title: "Plant-based and vegan",
    text: "100% plant-derived ingredients, made for everyday wellness.",
    icon: WHY_MOREVA[0].icon,
  },
  {
    title: "Convenient",
    text: "No measuring, mixing, or leafy taste — easy to take anywhere.",
    icon: WHY_MOREVA[2].icon,
  },
  {
    title: "Traceable and consistent",
    text: "Grown on our Vidisha farm and processed in-house from leaf to tablet.",
    icon: WHY_MOREVA[3].icon,
  },
];
function getFeatures(p) {
  const leafIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
  const sunIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </svg>
  );
  const checkIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );

  if (p.category === "powder") {
    return [
      { label: "100% Moringa Leaf", icon: leafIcon },
      { label: "Solar-Dried", icon: sunIcon },
      { label: "In-House Milled", icon: checkIcon },
    ];
  }
  if (p.category === "tablets") {
    return [
      { label: "Easy to Carry", icon: checkIcon },
      { label: "No Mixing Needed", icon: leafIcon },
      { label: "FSSAI Licensed", icon: sunIcon },
    ];
  }
  return [
    { label: "Own Farm Grown", icon: leafIcon },
    { label: "Solar-Dried", icon: sunIcon },
    { label: "In-House Packed", icon: checkIcon },
  ];
}

function getUsageCards(p) {
  if (p.category === "tablets" || (p.category === "bundles" && !p.packs.includes("pouch"))) {
    return [
      {
        title: "After meals",
        text: "Take one tablet with water after your meal",
        img: "/images/pdp/moreva-tablets-use-after-meals.png",
        alt: "MOREVA Super Moringa Tablets taken with water after meals",
      },
      {
        title: "On the go",
        text: "Pocket-friendly for travel, work and busy days. No mixing, no measuring",
        img: "/images/pdp/moreva-tablets-use-on-the-go.png",
        alt: "MOREVA Super Moringa Tablets carried on the go",
      },
      {
        title: "Part of your routine",
        text: "Keep the jar by your water bottle or desk so it is easy to remember",
        img: "/images/pdp/moreva-tablets-use-routine.png",
        alt: "MOREVA Super Moringa Tablets beside a water bottle on a desk",
      },
    ];
  }
  return [
    {
      title: "Morning Drink",
      text: "Stir half a teaspoon into 50 to 75 ml of lukewarm water.",
      img: "/images/pdp/moreva-use-morning-drink.png",
      alt: "Glass of warm moringa morning drink",
    },
    {
      title: "Smoothies",
      text: "Blend half a teaspoon into the smoothie you already like.",
      img: "/images/pdp/moreva-use-smoothie.png",
      alt: "Green moringa smoothie",
    },
    {
      title: "With Everyday Meals",
      text: "Mix into curd, chaas, dal, rice, soup, or dough.",
      img: "/images/pdp/moreva-use-meals.png",
      alt: "Moringa powder mixed into everyday Indian meals",
    },
  ];
}

function buildGallery(p) {
  if (p.handle === "moreva-moringa-powder-100g") {
    return [
      { key: "powder-1", src: "/images/pdp/Powder1.png", width: 1200, height: 1200, alt: "MOREVA Moringa Powder 100g lifestyle view", isPack: false },
      { key: "pouch", src: PACKS.pouch.src, width: PACKS.pouch.width, height: PACKS.pouch.height, alt: PACKS.pouch.alt, isPack: true },
      { key: "powder-2", src: "/images/pdp/Powder2.png", width: 1200, height: 1200, alt: "MOREVA Moringa Powder packaging front view", isPack: false },
      { key: "powder-3", src: "/images/pdp/Powder3.png", width: 1200, height: 1200, alt: "MOREVA Moringa Powder packaging back and nutrition details", isPack: false },
      { key: "powder-4", src: "/images/pdp/Powder4.png", width: 1200, height: 1200, alt: "MOREVA Moringa Powder bowl and leaves", isPack: false },
    ];
  }
  if (p.handle === "moreva-super-moringa-tablets-60") {
    return [
      { key: "t60-pack", src: PACKS["tablets-60"].src, width: PACKS["tablets-60"].width, height: PACKS["tablets-60"].height, alt: PACKS["tablets-60"].alt, isPack: true },
      { key: "t60-left", src: "/images/pdp/PackShotleft.png", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 60 angle view", isPack: true },
      { key: "t60-back", src: "/images/pdp/back260tab.png", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 60 back label", isPack: false },
      { key: "t60-barcode", src: "/images/pdp/8908027724010_1.png", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 60 barcode and label details", isPack: false },
      { key: "t60-nutri", src: "/images/pdp/Nutritional_info.jpg", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 60 nutritional information", isPack: false },
    ];
  }
  if (p.handle === "moreva-super-moringa-tablets-120") {
    return [
      { key: "t120-pack", src: PACKS["tablets-120"].src, width: PACKS["tablets-120"].width, height: PACKS["tablets-120"].height, alt: PACKS["tablets-120"].alt, isPack: true },
      { key: "t120-front", src: "/images/pdp/front2.jpg-1.jpg", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 120 front packaging", isPack: false },
      { key: "t120-label1", src: "/images/pdp/Screenshot_2026-10-04_143051.png", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 120 nutrition and label", isPack: false },
      { key: "t120-label2", src: "/images/pdp/Screenshot_2026-10-04_143104.png", width: 1200, height: 1200, alt: "MOREVA Super Moringa Tablets 120 barcode and pack details", isPack: false },
    ];
  }
  const items = [];
  if (p.handle === "moreva-moringa-wellness-bundle") {
    items.push({ key: "bundle-life", src: "/images/category-bundles-lifestyle.jpg", width: 1024, height: 1024, alt: "MOREVA Daily Start bundle lifestyle view", isPack: false });
  }
  const seen = new Set();
  for (const key of p.packs) {
    if (!seen.has(key) && PACKS[key]) {
      seen.add(key);
      items.push({ key, src: PACKS[key].src, width: PACKS[key].width, height: PACKS[key].height, alt: PACKS[key].alt, isPack: true });
    }
  }
  if (p.packs.includes("pouch")) {
    items.push({ key: "powder-3", src: "/images/pdp/Powder3.png", width: 1200, height: 1200, alt: "MOREVA Moringa Powder nutritional details", isPack: false });
  }
  items.push({ key: "nutri", src: "/images/pdp/Nutritional_info.jpg", width: 1200, height: 1200, alt: "MOREVA nutritional information", isPack: false });
  return items;
}

function getProductFaqs(p) {
  const base = [
    {
      q: "Where is the moringa grown?",
      a: "On our own farm in Vidisha, Madhya Pradesh.",
    },
    {
      q: "How are the leaves dried and processed?",
      a: "Leaves are selectively harvested, washed, dried in our solar tunnel dryer, and milled and packed in-house using a stainless steel multi mill.",
    },
    {
      q: "Is MOREVA certified organic?",
      a: "Our farm is currently in its second year of organic conversion, so we do not claim certified organic status at this stage.",
    },
    {
      q: "How should I store MOREVA?",
      a: "Keep the pouch or bottle tightly closed in a cool, dry place away from direct sunlight.",
    },
    {
      q: "Is MOREVA FSSAI licensed?",
      a: `Yes. Our FSSAI licence number is ${site.fssai}.`,
    },
    {
      q: "How do shipping and returns work?",
      a: `Orders ship within 24 to 48 hours on business days across India, with free shipping from ₹${site.freeShippingFrom}.`,
    },
  ];
  if (p.category === "tablets") {
    return [
      {
        q: "What is in the tablets?",
        a: "Moringa leaf powder, moringa gum, and acacia gum. The gums hold the tablet together.",
      },
      {
        q: "How should I take the tablets?",
        a: p.use,
      },
      ...base,
    ];
  }
  return [
    {
      q: "What is in the powder?",
      a: "Only dried, milled moringa (Moringa oleifera) leaves. Nothing else is added.",
    },
    {
      q: "What does the powder taste like?",
      a: "Mild and earthy, a little like spinach. It mixes easily into curd, chaas, dal, smoothies, and dough.",
    },
    ...base,
  ];
}

export default function ProductDetail({ product, related = [] }) {
  const [activeHandle, setActiveHandle] = useState(product.handle);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [hoverZoom, setHoverZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewZoom, setPreviewZoom] = useState(false);
  const [openSection, setOpenSection] = useState(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [recipePart, setRecipePart] = useState(0);
  const [quickProduct, setQuickProduct] = useState(null);

  // Feedback form state
  const [revRating, setRevRating] = useState(0);
  const [revName, setRevName] = useState("");
  const [revEmail, setRevEmail] = useState("");
  const [revCategory, setRevCategory] = useState("");
  const [revMessage, setRevMessage] = useState("");
  const [revErrors, setRevErrors] = useState({});
  const [revStatus, setRevStatus] = useState("");

  const previewDialog = useRef(null);
  const purchaseRef = useRef(null);
  const touchStartX = useRef(0);
  const router = useRouter();
  const { add } = useCart();

  const packChoices = useMemo(() => {
    const core = CORE_PACK_HANDLES.map((h) => products.find((p) => p.handle === h)).filter(Boolean);
    if (product.type === "bundle") {
      return products.filter((p) => p.type === "bundle");
    }
    return core;
  }, [product.type]);

  const activeProduct = useMemo(
    () => products.find((p) => p.handle === activeHandle) || product,
    [activeHandle, product]
  );

  const gallery = useMemo(() => buildGallery(activeProduct), [activeProduct]);

  useEffect(() => {
    const el = purchaseRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [activeProduct.handle]);

  const currentSlide = gallery[activeImg] || gallery[0];

  useEffect(() => {
    const dialog = previewDialog.current;
    if (!dialog) return;
    if (previewOpen && !dialog.open) dialog.showModal();
    else if (!previewOpen && dialog.open) dialog.close();
  }, [previewOpen]);

  const matchedReviews = useMemo(() => {
    return communityReviews.items.filter(
      (item) =>
        item.productHandle === activeProduct.handle ||
        (item.product && activeProduct.size.toLowerCase().includes(item.product.toLowerCase()))
    );
  }, [activeProduct.handle, activeProduct.size]);

  const productRating = useMemo(() => {
    if (matchedReviews.length === 0) return 0;
    const sum = matchedReviews.reduce((acc, r) => acc + (r.rating || 5), 0);
    return sum / matchedReviews.length;
  }, [matchedReviews]);

  const productReviewData = useMemo(
    () => ({
      ...communityReviews,
      rating: productRating,
      total: matchedReviews.length,
      items: matchedReviews,
    }),
    [matchedReviews, productRating]
  );

  const hasVerifiedReviews = matchedReviews.length > 0;
  const isTabletOnly =
    activeProduct.category === "tablets" ||
    (activeProduct.category === "bundles" && !activeProduct.packs.includes("pouch"));
  const whyItems = activeProduct.category === "tablets" ? WHY_MOREVA_TABLETS : WHY_MOREVA;

  const activeRelated = useMemo(() => {
    const dynamic = products.filter((item) => item.handle !== activeProduct.handle).slice(0, 3);
    return dynamic.length > 0 ? dynamic : related;
  }, [activeProduct.handle, related]);

  const accordions = [
    {
      title: "Product Description",
      content: `${activeProduct.name} (${activeProduct.size}). ${activeProduct.line}`,
    },
    {
      title: "Ingredients",
      content: activeProduct.ingredients,
    },
    {
      title: "Nutrition Information",
      content:
        "Detailed nutritional information is printed directly on the product packaging. No unverified nutritional claims are listed online.",
    },
    {
      title: "Directions for Use",
      content: activeProduct.use,
    },
    {
      title: "Storage",
      content:
        "Keep the pouch or bottle tightly closed in a cool, dry place away from direct sunlight.",
    },
    {
      title: "Manufacturer Information",
      content: `${site.company}, ${site.address}. FSSAI Lic. No. ${site.fssai}.`,
    },
    {
      title: "Shipping and Returns",
      content: `Orders ship within 24 to 48 hours on business days across India. Free shipping from ₹${site.freeShippingFrom}. For order support or returns, email ${site.email} or call ${site.phone} with your order number.`,
    },
  ];

  const usageCards = useMemo(() => getUsageCards(activeProduct), [activeProduct]);
  const productFaqs = useMemo(() => getProductFaqs(activeProduct), [activeProduct]);
  const visibleFaqs = showAllFaqs ? productFaqs : productFaqs.slice(0, 5);
  const features = useMemo(() => getFeatures(activeProduct), [activeProduct]);

  function selectPack(p) {
    setActiveHandle(p.handle);
    setActiveImg(0);
    setHoverZoom(false);
    setPreviewZoom(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/products/${p.handle}`);
    }
  }

  function handlePointerMove(e) {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  }

  function handleBuyNow() {
    add(activeProduct.handle, qty, { openDrawer: false });
    router.push("/checkout");
  }

  function handleReviewSubmit(e) {
    e.preventDefault();
    const next = {};
    if (revRating < 1) next.rating = "Select a star rating.";
    if (!revName.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(revEmail.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!revCategory) next.category = "Select a feedback category.";
    if (!revMessage.trim()) next.message = "Enter your review or feedback.";
    setRevErrors(next);
    if (Object.keys(next).length > 0) return;

    setRevStatus(
      "Review submission API (/api/reviews) is being connected. Your feedback was not published."
    );
  }

  const hasSavings =
    typeof activeProduct.compareAtPrice === "number" &&
    activeProduct.compareAtPrice > activeProduct.price;

  return (
    <>
      <div className="wrap pdp-wrap">
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/collections/products">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{activeProduct.name}</span>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-gallery-stage">
              <div
                className={hoverZoom ? "pdp-main-frame is-zoomed" : "pdp-main-frame"}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setHoverZoom(true);
                  }
                }}
                onMouseLeave={() => {
                  setHoverZoom(false);
                  setOrigin({ x: 50, y: 50 });
                }}
                onMouseMove={handlePointerMove}
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX || 0;
                }}
                onTouchEnd={(e) => {
                  const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX.current;
                  if (Math.abs(dx) > 40 && gallery.length > 1) {
                    setActiveImg((idx) =>
                      dx < 0 ? (idx + 1) % gallery.length : (idx - 1 + gallery.length) % gallery.length
                    );
                  }
                }}
              >
                <Image
                  src={currentSlide.src}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  sizes="(max-width: 799px) 92vw, 520px"
                  alt={currentSlide.alt}
                  priority
                  className={currentSlide.isPack ? "pdp-img-pack" : "pdp-img-cover"}
                  style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
                  onClick={() => {
                    setPreviewZoom(false);
                    setPreviewOpen(true);
                  }}
                />
                <button
                  type="button"
                  className="pdp-zoom-btn"
                  aria-label="Open full-screen image preview"
                  onClick={() => {
                    setPreviewZoom(false);
                    setPreviewOpen(true);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="m16 16 4.5 4.5" />
                    <path d="M11 8.5v5M8.5 11h5" />
                  </svg>
                </button>
              </div>

              {gallery.length > 1 && (
                <div className="pdp-thumbs" role="group" aria-label="Product images">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.key}
                      type="button"
                      className={idx === activeImg ? "pdp-thumb is-active" : "pdp-thumb"}
                      aria-pressed={idx === activeImg}
                      aria-label={`View ${item.alt}`}
                      onClick={() => {
                        setActiveImg(idx);
                        setHoverZoom(false);
                      }}
                    >
                      <Image
                        src={item.src}
                        width={item.width}
                        height={item.height}
                        sizes="64px"
                        alt=""
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="pdp-info">
            <h1>{activeProduct.name}</h1>
            <p className="pdp-desc">{activeProduct.line}</p>

            {hasVerifiedReviews && (
              <a href="#pdp-customer-reviews" className="pdp-rating-row pdp-rating-link">
                <span className="pdp-stars" aria-hidden="true">★★★★★</span>
                <span>
                  {productRating.toFixed(1)} ({matchedReviews.length}{" "}
                  {matchedReviews.length === 1 ? "verified review" : "verified reviews"})
                </span>
              </a>
            )}

            <ul className="pdp-feature-list" aria-label="Product highlights">
              {features.map((f) => (
                <li key={f.label}>
                  <span className="pdp-feature-icon">{f.icon}</span>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>

            <div className="pdp-meta-row">
              <strong className="pdp-price">{rupees(activeProduct.price)}</strong>
              {hasSavings && (
                <>
                  <span className="pdp-compare-price">
                    {rupees(activeProduct.compareAtPrice)}
                  </span>
                  <span className="pdp-savings">
                    Save {rupees(activeProduct.compareAtPrice - activeProduct.price)}
                  </span>
                </>
              )}
              <span className="pdp-size">{activeProduct.size}</span>
            </div>

            <div className="pdp-variants">
              <span className="pdp-label">Choose Your Pack</span>
              <div className="pdp-pack-cards" role="group" aria-label="Choose Your Pack">
                {packChoices.map((p) => {
                  const selected = p.handle === activeProduct.handle;
                  const packSavings =
                    typeof p.compareAtPrice === "number" && p.compareAtPrice > p.price
                      ? p.compareAtPrice - p.price
                      : 0;
                  return (
                    <button
                      key={p.handle}
                      type="button"
                      className={selected ? "pdp-pack-card is-active" : "pdp-pack-card"}
                      aria-pressed={selected}
                      onClick={() => selectPack(p)}
                    >
                      <span className="pdp-pack-name">{p.name}</span>
                      <span className="pdp-pack-size">{p.size}</span>
                      <strong className="pdp-pack-price">{rupees(p.price)}</strong>
                      {packSavings > 0 && (
                        <span className="pdp-pack-save">Save {rupees(packSavings)}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={purchaseRef} className="pdp-purchase">
              <div className="pdp-purchase-row">
                <div className="qty">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={qty === 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={qty === 20}
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                  >
                    +
                  </button>
                </div>

                <div className="pdp-cta-stack">
                  <button
                    type="button"
                    className="pdp-add-btn"
                    onClick={() => add(activeProduct.handle, qty)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 7h12l1 13H5L6 7Z" />
                      <path d="M9 7V6a3 3 0 0 1 6 0v1" />
                    </svg>
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    className="pdp-buy-now"
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </button>
                </div>
              </div>

              <p className="pdp-trust-note">
                Free shipping from ₹{site.freeShippingFrom} · FSSAI Lic. No. {site.fssai}
              </p>
            </div>

            <div className="pdp-accordions">
              {accordions.map((sec, idx) => {
                const isOpen = openSection === idx;
                const btnId = `pdp-acc-btn-${idx}`;
                const panelId = `pdp-acc-panel-${idx}`;
                return (
                  <div key={sec.title} className={isOpen ? "faq-item is-open" : "faq-item"}>
                    <h2 className="faq-heading">
                      <button
                        id={btnId}
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenSection(isOpen ? -1 : idx)}
                      >
                        <span>{sec.title}</span>
                        <svg
                          className="faq-chevron"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h2>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className="faq-panel"
                    >
                      <div className="faq-panel-inner">
                        <p>{sec.content}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose MOREVA? */}
      <section className="pale pdp-why-band" aria-labelledby="pdp-why-heading">
        <div className="wrap section">
          <header className="sec-head pdp-sec-head">
            <h2 id="pdp-why-heading">Why Choose MOREVA?</h2>
          </header>
          <div className="pdp-why-grid">
            {whyItems.map((item) => (
              <div key={item.title} className="pdp-why-item">
                <span className="pdp-why-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indulge in Moringa / Moringa, Made Simple */}
      <section className="wrap section pdp-usage-section" aria-labelledby="pdp-usage-heading">
        <header className="sec-head pdp-sec-head pdp-usage-head">
          <h2 id="pdp-usage-heading">
            {isTabletOnly ? "Moringa, Made Simple" : "Indulge in Moringa"}
          </h2>
          <p className="pdp-usage-serving">{activeProduct.use}</p>
        </header>
        <div className="pdp-usage-grid">
          {usageCards.map((card) => (
            <article key={card.title} className="pdp-usage-card">
              <div className="pdp-usage-img">
                <Image
                  src={card.img}
                  width={640}
                  height={480}
                  sizes="(max-width: 799px) 100vw, 33vw"
                  alt={card.alt}
                  loading="lazy"
                />
              </div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Moringa Paratha Recipe (Powder & Powder Bundles) */}
      {activeProduct.packs.includes("pouch") && (
        <section className="wrap section pdp-recipe-section" aria-labelledby="pdp-recipe-heading">
          <div className="pdp-recipe-grid">
            <div className="pdp-recipe-media">
              <Image
                src="/images/pdp/moreva-moringa-paratha.png"
                width={900}
                height={700}
                sizes="(max-width: 799px) 100vw, 44vw"
                alt="Freshly cooked MOREVA moringa paratha"
                loading="lazy"
              />
            </div>
            <div className="pdp-recipe-copy">
              <h2 id="pdp-recipe-heading">Tonight, try it in a paratha.</h2>
              <p className="pdp-recipe-serving">
                Makes 4 · 1 teaspoon MOREVA Moringa Powder
              </p>

              <div className="pdp-recipe-accordions">
                <div className={recipePart === 0 ? "faq-item is-open" : "faq-item"}>
                  <h3 className="faq-heading">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={recipePart === 0}
                      onClick={() => setRecipePart(recipePart === 0 ? -1 : 0)}
                    >
                      <span>Ingredients</span>
                      <svg className="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </h3>
                  <div className="faq-panel" aria-hidden={recipePart !== 0}>
                    <div className="faq-panel-inner">
                      <p>
                        1 cup atta, 1 teaspoon MOREVA Moringa Powder, salt to taste, ¼
                        teaspoon ajwain if you like it, water, and ghee or oil for cooking.
                      </p>
                    </div>
                  </div>
                </div>

                <div className={recipePart === 1 ? "faq-item is-open" : "faq-item"}>
                  <h3 className="faq-heading">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={recipePart === 1}
                      onClick={() => setRecipePart(recipePart === 1 ? -1 : 1)}
                    >
                      <span>Preparation Method</span>
                      <svg className="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </h3>
                  <div className="faq-panel" aria-hidden={recipePart !== 1}>
                    <div className="faq-panel-inner">
                      <ol className="pdp-recipe-steps">
                        <li>Mix the dry ingredients, then add water little by little and knead a soft dough.</li>
                        <li>Cover and rest for 15 minutes.</li>
                        <li>Divide into 4 and roll each one out.</li>
                        <li>Cook on a hot tawa until both sides have golden spots. Brush with ghee and serve with curd.</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Product-Specific FAQs */}
      <section className="wrap section split pdp-faq-section" aria-labelledby="pdp-faq-heading">
        <div className="pdp-faq-left">
          <h2 id="pdp-faq-heading">Frequently Asked Questions</h2>
          <img
            className="pdp-faq-sprig"
            src="/images/sprig.webp"
            alt=""
            width="140"
            height="208"
            aria-hidden="true"
            loading="lazy"
          />
        </div>
        <div>
          <Faqs items={visibleFaqs} />
          {productFaqs.length > 5 && (
            <button
              type="button"
              className="text-link pdp-faq-more"
              onClick={() => setShowAllFaqs((s) => !s)}
            >
              {showAllFaqs ? "Show Fewer FAQs" : "View More FAQs"}
            </button>
          )}
        </div>
      </section>

      {/* Related Products */}
      {activeRelated.length > 0 && (
        <section className="pale pdp-related" aria-labelledby="pdp-related-heading">
          <div className="wrap section pdp-related-layout">
            <header className="pdp-related-head">
              <h2 id="pdp-related-heading">Related Products</h2>
            </header>
            <div className="showcase-cards pdp-related-showcase">
              {activeRelated.map((item, idx) => {
                const tones = ["sage", "cream", "gold"];
                const tone = tones[idx % tones.length];
                const isContainRel = item.handle === "moreva-super-moringa-tablets-120";
                const relImg =
                  item.handle === "moreva-super-moringa-tablets-120"
                    ? PACKS["tablets-120"].src
                    : LIFESTYLE_BY_HANDLE[item.handle]?.src ||
                      (item.category === "bundles"
                        ? "/images/category-bundles-lifestyle.jpg"
                        : item.category === "tablets"
                          ? "/images/category-tablets-lifestyle.jpg"
                          : "/images/category-powder-lifestyle.jpg");

                return (
                  <div key={item.handle} className="pdp-rel-card-wrap">
                    <Link
                      href={`/products/${item.handle}`}
                      className={`showcase-card showcase-card--${tone} pdp-rel-card`}
                    >
                      <div className="showcase-card-copy">
                        <div>
                          <h3>{item.name}</h3>
                          <span className="pdp-rel-size">{item.size}</span>
                        </div>
                        <p className="showcase-price">{rupees(item.price)}</p>
                      </div>

                      <div className="showcase-card-media">
                        <Image
                          src={relImg}
                          width={1024}
                          height={1024}
                          sizes="(max-width: 799px) 100vw, 24vw"
                          alt={`${item.name}, ${item.size}`}
                          className={
                            isContainRel
                              ? "showcase-img-primary pdp-rel-img-contain"
                              : "showcase-img-primary"
                          }
                          loading="lazy"
                        />
                        <span className="showcase-cta" aria-hidden="true">
                          <span className="showcase-cta-arrow">→</span>
                          <span className="showcase-cta-label">Explore</span>
                        </span>
                      </div>
                    </Link>
                    <button
                      type="button"
                      className="quick-view-trigger pdp-rel-qv"
                      aria-label={`Quick shop ${item.name}, ${item.size}`}
                      onClick={() => setQuickProduct(item)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="2.75" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Share Your Feedback */}
      <section className="wrap section pdp-feedback-section" id="pdp-share-feedback" aria-labelledby="pdp-feedback-heading">
        <div className="pdp-feedback-grid">
          <div className="pdp-feedback-visual">
            <h2 id="pdp-feedback-heading">Your feedback helps us grow.</h2>
            <p>Share your experience with MOREVA {activeProduct.name}.</p>
            <Image
              src="/images/pdp/moreva-powder-bowl-cutout.png"
              width={640}
              height={480}
              sizes="(max-width: 799px) 220px, 320px"
              alt="MOREVA moringa powder in a wooden bowl with fresh leaves"
              loading="lazy"
            />
          </div>

          <form className="pdp-review-form" onSubmit={handleReviewSubmit} noValidate>
            <div className="pdp-star-picker" role="group" aria-label="Rating">
              <span className="pdp-label">Your rating</span>
              <div className="pdp-star-buttons">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={star <= revRating ? "pdp-star-btn is-on" : "pdp-star-btn"}
                    aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                    aria-pressed={star === revRating}
                    onClick={() => {
                      setRevRating(star);
                      if (revErrors.rating) setRevErrors((p) => ({ ...p, rating: "" }));
                    }}
                  >
                    {star <= revRating ? "★" : "☆"}
                  </button>
                ))}
              </div>
              {revErrors.rating && <p className="checkout-error">{revErrors.rating}</p>}
            </div>

            <div className="checkout-row-2">
              <div className="checkout-field">
                <label htmlFor="rev-name">Name</label>
                <input
                  id="rev-name"
                  type="text"
                  value={revName}
                  onChange={(e) => {
                    setRevName(e.target.value);
                    if (revErrors.name) setRevErrors((p) => ({ ...p, name: "" }));
                  }}
                  aria-invalid={Boolean(revErrors.name)}
                  required
                />
                {revErrors.name && <p className="checkout-error">{revErrors.name}</p>}
              </div>
              <div className="checkout-field">
                <label htmlFor="rev-email">Email (kept private)</label>
                <input
                  id="rev-email"
                  type="email"
                  value={revEmail}
                  onChange={(e) => {
                    setRevEmail(e.target.value);
                    if (revErrors.email) setRevErrors((p) => ({ ...p, email: "" }));
                  }}
                  aria-invalid={Boolean(revErrors.email)}
                  required
                />
                {revErrors.email && <p className="checkout-error">{revErrors.email}</p>}
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="rev-cat">Feedback category</label>
              <select
                id="rev-cat"
                value={revCategory}
                onChange={(e) => {
                  setRevCategory(e.target.value);
                  if (revErrors.category) setRevErrors((p) => ({ ...p, category: "" }));
                }}
                aria-invalid={Boolean(revErrors.category)}
                required
              >
                <option value="">Select category</option>
                <option value="Product Quality">Product Quality</option>
                <option value="Packaging">Packaging</option>
                <option value="Taste / Usage">Taste / Usage</option>
                <option value="Delivery">Delivery</option>
              </select>
              {revErrors.category && <p className="checkout-error">{revErrors.category}</p>}
            </div>

            <div className="checkout-field">
              <label htmlFor="rev-msg">Message</label>
              <textarea
                id="rev-msg"
                rows={3}
                value={revMessage}
                onChange={(e) => {
                  setRevMessage(e.target.value);
                  if (revErrors.message) setRevErrors((p) => ({ ...p, message: "" }));
                }}
                aria-invalid={Boolean(revErrors.message)}
                required
              />
              {revErrors.message && <p className="checkout-error">{revErrors.message}</p>}
            </div>

            <button type="submit" className="button pdp-feedback-submit">
              Submit Feedback
            </button>

            {revStatus && (
              <p className="auth-status-note" role="status">
                {revStatus}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="pdp-customer-reviews" className="pdp-reviews-section" aria-labelledby="shop-reviews-heading">
        <div className="wrap pdp-reviews-summary-bar">
          {hasVerifiedReviews ? (
            <p className="pdp-reviews-summary">
              <strong>{productRating.toFixed(1)}</strong> out of 5 · Based on{" "}
              {matchedReviews.length}{" "}
              {matchedReviews.length === 1 ? "verified review" : "verified reviews"} for this pack
            </p>
          ) : (
            <p className="pdp-reviews-summary">
              No verified reviews published for this pack yet.
            </p>
          )}
        </div>
        {hasVerifiedReviews && <ShopReviewsCarousel data={productReviewData} />}
      </section>

      {quickProduct && (
        <QuickViewModal
          product={quickProduct}
          open={Boolean(quickProduct)}
          onClose={() => setQuickProduct(null)}
        />
      )}

      {stickyVisible && (
        <div className="pdp-sticky-bar" role="region" aria-label="Quick purchase">
          <div className="pdp-sticky-meta">
            <strong>{activeProduct.name}</strong>
            <span>{rupees(activeProduct.price)}</span>
          </div>
          <div className="pdp-sticky-actions">
            <button
              type="button"
              className="pdp-sticky-add"
              onClick={() => add(activeProduct.handle, qty)}
            >
              Add to Cart
            </button>
            <button type="button" className="pdp-sticky-buy" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      )}

      <dialog
        ref={previewDialog}
        className="pdp-lightbox"
        aria-label={`Image preview: ${currentSlide.alt}`}
        onClose={() => {
          setPreviewOpen(false);
          setPreviewZoom(false);
        }}
        onClick={(e) => {
          if (e.target === previewDialog.current) {
            setPreviewOpen(false);
            setPreviewZoom(false);
          }
        }}
      >
        <div className="pdp-lightbox-bar">
          <span className="pdp-lightbox-hint">
            {previewZoom ? "Tap image to reset" : "Tap or pinch to zoom"}
          </span>
          <button
            type="button"
            className="pdp-lightbox-close"
            aria-label="Close preview"
            onClick={() => {
              setPreviewOpen(false);
              setPreviewZoom(false);
            }}
          >
            Close
          </button>
        </div>
        <div className={previewZoom ? "pdp-lightbox-stage is-zoomed" : "pdp-lightbox-stage"}>
          <img
            src={currentSlide.src}
            width={currentSlide.width}
            height={currentSlide.height}
            alt={currentSlide.alt}
            onClick={() => setPreviewZoom((z) => !z)}
          />
        </div>
      </dialog>
    </>
  );
}
