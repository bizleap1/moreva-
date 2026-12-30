"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PACKS, products } from "@/data/products";
import { useCart } from "./CartProvider";
import SearchOverlay from "./SearchOverlay";

const links = [
  ["Home", "/"],
  ["Shop", "/collections/products"],
  ["Our Story", "/pages/about-us"],
  ["Explore MOREVA", "/pages/explore-moreva"],
  ["Journal", "/pages/information-corner"],
  ["Jivanti", "/pages/jivanti"],
];

const packsForHandle = (handle) =>
  products.find((p) => p.handle === handle)?.packs || ["pouch"];

const MEGA_CATEGORIES = [
  {
    title: "Moringa Powder",
    href: "/collections/products?category=powder",
    preview: "moreva-moringa-powder-100g",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
    items: [
      {
        label: "Moringa Powder 100g",
        href: "/products/moreva-moringa-powder-100g",
        preview: "moreva-moringa-powder-100g",
      },
    ],
  },
  {
    title: "Moringa Tablets",
    href: "/collections/products?category=tablets",
    preview: "category:tablets",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
    items: [
      {
        label: "Tablets 60",
        href: "/products/moreva-super-moringa-tablets-60",
        preview: "moreva-super-moringa-tablets-60",
      },
      {
        label: "Tablets 120",
        href: "/products/moreva-super-moringa-tablets-120",
        preview: "moreva-super-moringa-tablets-120",
      },
    ],
  },
  {
    title: "Bundles",
    href: "/collections/products?category=bundles",
    preview: "category:bundles",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22V12" />
        <path d="m3 7 9 5 9-5" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      </svg>
    ),
    items: [
      {
        label: "Daily Start",
        href: "/products/moreva-moringa-wellness-bundle",
        preview: "moreva-moringa-wellness-bundle",
      },
      {
        label: "Daily Ritual",
        href: "/products/moreva-2-month-wellness-bundle",
        preview: "moreva-2-month-wellness-bundle",
      },
      {
        label: "Ritual Reserve (6-month)",
        href: "/products/moreva-moringa-tablets-6-month-supply-bundle",
        preview: "moreva-moringa-tablets-6-month-supply-bundle",
      },
    ],
  },
];

const PREVIEW_COMPOSITIONS = {
  all: { packs: ["pouch", "tablets-60", "tablets-120"], layout: "all" },
  "moreva-moringa-powder-100g": {
    packs: packsForHandle("moreva-moringa-powder-100g"),
    layout: "single",
  },
  "category:tablets": {
    packs: ["tablets-60", "tablets-120"],
    layout: "pair",
  },
  "moreva-super-moringa-tablets-60": {
    packs: packsForHandle("moreva-super-moringa-tablets-60"),
    layout: "single",
  },
  "moreva-super-moringa-tablets-120": {
    packs: packsForHandle("moreva-super-moringa-tablets-120"),
    layout: "single",
  },
  "category:bundles": {
    packs: packsForHandle("moreva-moringa-wellness-bundle"),
    layout: "pair",
  },
  "moreva-moringa-wellness-bundle": {
    packs: packsForHandle("moreva-moringa-wellness-bundle"),
    layout: "pair",
  },
  "moreva-2-month-wellness-bundle": {
    packs: packsForHandle("moreva-2-month-wellness-bundle"),
    layout: "pair",
  },
  "moreva-moringa-tablets-6-month-supply-bundle": {
    packs: packsForHandle("moreva-moringa-tablets-6-month-supply-bundle"),
    layout: "trio",
  },
};

function isLinkActive(pathname, href) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  if (href === "/collections/products") {
    return pathname === href || pathname.startsWith("/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const [clear, setClear] = useState(pathname === "/");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [previewKey, setPreviewKey] = useState("all");
  const headerRef = useRef(null);
  const searchBtnRef = useRef(null);
  const shopBtnRef = useRef(null);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedRef = useRef(false);
  // Prepared for authenticated session state; unauthenticated users route to /login.
  const accountHref = "/login";

  const cancelShopClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openShopMenu = (fromHover = false) => {
    cancelShopClose();
    if (fromHover && !shopOpen) {
      hoverOpenedRef.current = true;
    }
    setShopOpen(true);
  };

  const scheduleShopClose = () => {
    cancelShopClose();
    closeTimerRef.current = setTimeout(() => {
      hoverOpenedRef.current = false;
      setShopOpen(false);
      setPreviewKey("all");
    }, 120);
  };

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
    setMobileShopOpen(false);
    setPreviewKey("all");
  }, [pathname]);

  useEffect(() => () => cancelShopClose(), []);

  // Close desktop mega menu on Escape or outside click
  useEffect(() => {
    if (!shopOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setShopOpen(false);
        setPreviewKey("all");
        shopBtnRef.current?.focus();
      }
    };

    const handlePointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setShopOpen(false);
        setPreviewKey("all");
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [shopOpen]);

  // Close mobile menu on Escape key and outside click
  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handlePointer = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [menuOpen]);

  // See-through while the film is behind the menu, cream everywhere else.
  useEffect(() => {
    const story = document.querySelector(".story");
    if (!story) {
      setClear(false);
      return;
    }
    const stage = story.querySelector(".stage");
    const check = () => setClear((stage || story).getBoundingClientRect().bottom > 92);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  const headerClass = [
    "header",
    clear && !shopOpen ? "is-clear" : "",
    shopOpen ? "is-mega-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header ref={headerRef} className={headerClass}>
      <div className="header-bar">
        <Link href="/" className="logo">
          <img src="/images/logo.png" alt="MOREVA home" width="544" height="120" />
        </Link>

        <nav className="nav" aria-label="Main">
          {links.map(([name, href]) => {
            const active = isLinkActive(pathname, href);
            if (name === "Shop") {
              return (
                <div
                  key={href}
                  className={shopOpen ? "nav-shop-wrap is-open" : "nav-shop-wrap"}
                  onMouseEnter={() => openShopMenu(true)}
                  onMouseLeave={scheduleShopClose}
                >
                  <Link
                    href={href}
                    className={active ? "nav-shop-link is-active" : "nav-shop-link"}
                    onClick={() => setShopOpen(false)}
                  >
                    Shop
                  </Link>
                  <button
                    ref={shopBtnRef}
                    type="button"
                    className="nav-shop-chevron-btn"
                    aria-label="Toggle Shop menu"
                    aria-expanded={shopOpen}
                    aria-controls="shop-mega-menu"
                    onClick={() => {
                      cancelShopClose();
                      if (shopOpen && hoverOpenedRef.current) {
                        hoverOpenedRef.current = false;
                        return;
                      }
                      hoverOpenedRef.current = false;
                      setShopOpen((o) => !o);
                    }}
                  >
                    <svg
                      className="nav-shop-chevron"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
              );
            }
            return (
              <Link
                key={href}
                href={href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => setShopOpen(false)}
              >
                {name}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            ref={searchBtnRef}
            type="button"
            className="search-button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setShopOpen(false);
              setSearchOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <Link
            href={accountHref}
            className="account-button"
            aria-label="Account"
            onClick={() => {
              setMenuOpen(false);
              setShopOpen(false);
            }}
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
            </svg>
          </Link>

          <button
            className="cart-button"
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setShopOpen(false);
              setOpen(true);
            }}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.5 8h13l1 12.5h-15z" />
              <path d="M8.75 10.5V7a3.25 3.25 0 0 1 6.5 0v3.5" />
            </svg>
            {count > 0 && <span>{count}</span>}
          </button>

          <div ref={menuRef} className={menuOpen ? "menu is-open" : "menu"}>
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {menuOpen && (
              <nav id="mobile-nav" aria-label="Mobile">
                {links.map(([name, href]) => {
                  const active = isLinkActive(pathname, href);
                  if (name === "Shop") {
                    return (
                      <div key={href} className="mobile-shop-group">
                        <div className="mobile-shop-row">
                          <Link
                            href={href}
                            className={active ? "mobile-shop-link is-active" : "mobile-shop-link"}
                            onClick={() => {
                              setMenuOpen(false);
                              setMobileShopOpen(false);
                            }}
                          >
                            Shop
                          </Link>
                          <button
                            type="button"
                            className={
                              mobileShopOpen
                                ? "mobile-shop-chevron-btn is-open"
                                : "mobile-shop-chevron-btn"
                            }
                            aria-label="Toggle Shop submenu"
                            aria-expanded={mobileShopOpen}
                            onClick={() => setMobileShopOpen((o) => !o)}
                          >
                            <svg
                              className="mobile-shop-chevron"
                              width="16"
                              height="16"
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
                        </div>

                        {mobileShopOpen && (
                          <div className="mobile-shop-sub">
                            <Link href="/collections/products" onClick={() => setMenuOpen(false)}>
                              Shop All
                            </Link>
                            <Link href="/collections/products?category=powder" onClick={() => setMenuOpen(false)}>
                              Moringa Powder
                            </Link>
                            <Link href="/products/moreva-super-moringa-tablets-60" onClick={() => setMenuOpen(false)}>
                              Tablets 60
                            </Link>
                            <Link href="/products/moreva-super-moringa-tablets-120" onClick={() => setMenuOpen(false)}>
                              Tablets 120
                            </Link>
                            <Link href="/products/moreva-moringa-wellness-bundle" onClick={() => setMenuOpen(false)}>
                              Daily Start
                            </Link>
                            <Link href="/products/moreva-2-month-wellness-bundle" onClick={() => setMenuOpen(false)}>
                              Daily Ritual
                            </Link>
                            <Link href="/products/moreva-moringa-tablets-6-month-supply-bundle" onClick={() => setMenuOpen(false)}>
                              Ritual Reserve (6-month)
                            </Link>
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={active ? "is-active" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {name}
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </div>

      <div
        id="shop-mega-menu"
        className={shopOpen ? "mega-menu is-open" : "mega-menu"}
        aria-hidden={!shopOpen}
        onMouseEnter={() => openShopMenu(false)}
        onMouseLeave={scheduleShopClose}
      >
        <div className="mega-inner">
          <div className="mega-cols" onMouseLeave={() => setPreviewKey("all")}>
            {MEGA_CATEGORIES.map((cat) => (
              <div key={cat.title} className="mega-col">
                <Link
                  href={cat.href}
                  className="mega-cat-head"
                  tabIndex={shopOpen ? 0 : -1}
                  onMouseEnter={() => setPreviewKey(cat.preview)}
                  onFocus={() => setPreviewKey(cat.preview)}
                  onClick={() => setShopOpen(false)}
                >
                  <span className="mega-cat-icon">{cat.icon}</span>
                  <span>{cat.title}</span>
                </Link>
                <ul className="mega-list">
                  {cat.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="mega-link"
                        tabIndex={shopOpen ? 0 : -1}
                        onMouseEnter={() => setPreviewKey(item.preview)}
                        onFocus={() => setPreviewKey(item.preview)}
                        onClick={() => setShopOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="mega-col">
              <Link
                href="/collections/products"
                className="mega-cat-head"
                tabIndex={shopOpen ? 0 : -1}
                onMouseEnter={() => setPreviewKey("all")}
                onFocus={() => setPreviewKey("all")}
                onClick={() => setShopOpen(false)}
              >
                <span className="mega-cat-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </span>
                <span>Shop All</span>
              </Link>
              <ul className="mega-list">
                <li>
                  <Link
                    href="/collections/products"
                    className="mega-link"
                    tabIndex={shopOpen ? 0 : -1}
                    onMouseEnter={() => setPreviewKey("all")}
                    onFocus={() => setPreviewKey("all")}
                    onClick={() => setShopOpen(false)}
                  >
                    All Products
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mega-preview" aria-hidden="true">
            {Object.entries(PREVIEW_COMPOSITIONS).map(([key, spec]) => {
              const active = previewKey === key;
              return (
                <div
                  key={key}
                  data-preview={key}
                  className={
                    active
                      ? `mega-preview-layer mega-preview--${spec.layout} is-active`
                      : `mega-preview-layer mega-preview--${spec.layout}`
                  }
                >
                  {spec.packs.map((packKey, i) => {
                    const pack = PACKS[packKey];
                    return (
                      <Image
                        key={`${key}-${i}`}
                        src={pack.src}
                        width={pack.width}
                        height={pack.height}
                        sizes="180px"
                        alt=""
                        loading="eager"
                        className={`mega-preview-img mega-preview-img--${i}`}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={searchBtnRef}
      />
    </header>
  );
}
