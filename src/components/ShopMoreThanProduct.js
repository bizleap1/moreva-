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

const values = [
  {
    label: "Plant-based.",
    icon: (
      <svg {...iconProps}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    label: "Thoughtfully processed.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M18.36 5.64l-1.41 1.41M7.05 16.95l-1.41 1.41" />
      </svg>
    ),
  },
  {
    label: "Easy to add to your day.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </svg>
    ),
  },
  {
    label: "Made for modern routines.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20V10" />
        <path d="M12 14c-4.5 0-7-3-7-7 4 0 7 2.5 7 7Z" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4-2.5 7-7 7Z" />
      </svg>
    ),
  },
];

export default function ShopMoreThanProduct() {
  return (
    <section className="shop-values" aria-labelledby="shop-values-heading">
      <img
        className="shop-values-sprig"
        src="/images/sprig.webp"
        alt=""
        width="140"
        height="208"
        aria-hidden="true"
        loading="lazy"
      />
      <div className="wrap shop-values-inner">
        <div className="shop-values-copy">
          <h2 id="shop-values-heading">
            More Than a Product. A Plant for Everyday Life.
          </h2>
          <p>Simple, natural moringa for your everyday routine.</p>
        </div>

        <ul className="shop-values-grid">
          {values.map((item) => (
            <li key={item.label}>
              <span className="shop-values-icon">{item.icon}</span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
