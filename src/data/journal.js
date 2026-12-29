export const journalCategories = [
  { key: "Moringa", label: "Moringa" },
  { key: "Farming & Processing", label: "Farming & Processing" },
  { key: "Wellness", label: "Wellness" },
  { key: "Brand Journey", label: "Brand Journey" },
];

export const journalArticles = [
  {
    slug: "what-is-moringa-powder",
    category: "Moringa",
    title: "What is Moringa Powder?",
    excerpt:
      "Single-ingredient Moringa oleifera leaf, solar-dried on our Vidisha farm and milled fine for everyday kitchens.",
    readTime: "2 min read",
    image: {
      src: "/images/powder-bowl.webp",
      width: 860,
      height: 862,
      alt: "Bright green moringa powder in a wooden bowl with a fresh sprig beside it",
    },
    sections: [
      {
        heading: "One ingredient, nothing added",
        body: "MOREVA Moringa Powder is made solely from dried, milled Moringa oleifera leaves. Nothing else is added or blended.",
      },
      {
        heading: "Solar-dried on the farm",
        body: "Leaves are harvested and washed on our farm in Vidisha, Madhya Pradesh, then dried in a solar tunnel dryer where warm moving air carries moisture away.",
      },
      {
        heading: "Taste and texture",
        body: "The flavour is mild and earthy, a little like spinach, and the powder stirs easily into curd, chaas, dal, soups, smoothies, or dough.",
      },
    ],
  },
  {
    slug: "from-seed-to-finished-product",
    category: "Farming & Processing",
    title: "From Seed to Finished Product",
    excerpt:
      "How MOREVA selectively harvests moringa leaves, dries them in a solar tunnel, and mills them using a stainless steel multi mill.",
    readTime: "3 min read",
    image: {
      src: "/images/dryer.webp",
      width: 1788,
      height: 1340,
      alt: "Fresh moringa leaves drying inside the MOREVA solar tunnel dryer",
    },
    sections: [
      {
        heading: "Selective leaf harvesting",
        body: "Instead of breaking entire branches and processing them together, we selectively harvest the leaves themselves, avoiding the inclusion of stems and branches during harvesting.",
      },
      {
        heading: "Solar tunnel drying",
        body: "We dehydrate moringa leaves in a controlled solar tunnel dryer on the farm rather than relying on open-air drying.",
      },
      {
        heading: "Stainless steel multi mill processing",
        body: "For milling dried moringa leaves into powder, we use a stainless steel multi mill rather than a conventional pulverizer.",
      },
      {
        heading: "Organic conversion journey",
        body: "Our farm is currently in its second year of organic conversion, so we do not claim certified organic status. As part of our cultivation approach, we prepare our own natural farm inputs using naturally sourced ingredients.",
      },
    ],
  },
  {
    slug: "three-easy-ways-to-begin",
    category: "Wellness",
    title: "Three Easy Ways to Begin",
    excerpt:
      "Simple daily ways to include half a teaspoon of moringa powder or a tablet with meals.",
    readTime: "2 min read",
    image: {
      src: "/images/farm.webp",
      width: 1788,
      height: 1340,
      alt: "Founders walking between rows of moringa trees on the MOREVA farm",
    },
    sections: [
      {
        heading: "In warm water",
        body: "Stir half a teaspoon into 50 to 75 ml of lukewarm water.",
      },
      {
        heading: "In a smoothie",
        body: "Blend half a teaspoon into the smoothie you already like.",
      },
      {
        heading: "With a meal",
        body: "Mix a pinch or a small spoonful into rice, dal, curd, or chaas. If you prefer tablets, take one with water after meals, following the directions on your pack.",
      },
    ],
  },
  {
    slug: "from-agriculture-to-everyday-wellness",
    category: "Brand Journey",
    title: "From Agriculture to Everyday Wellness",
    excerpt:
      "The mother-daughter entrepreneurial journey behind MOREVA and Sukrut Organic Agriculture Pvt. Ltd.",
    readTime: "3 min read",
    image: {
      src: "/images/logo.png",
      width: 544,
      height: 120,
      alt: "MOREVA official logo",
      isLogo: true,
    },
    sections: [
      {
        heading: "Our agricultural roots",
        body: "Behind MOREVA is Sukrut Organic Agriculture Pvt. Ltd., an agricultural business built around working with nature. Rather than selling moringa as a raw commodity, we chose to sow our own seeds and manage cultivation, harvesting, washing, dehydration, milling, processing, and packaging ourselves.",
      },
      {
        heading: "A mother-daughter partnership",
        body: "MOREVA is a mother-daughter entrepreneurial journey—a shared ambition to build a business with purpose and bring an agricultural product into everyday wellness.",
      },
      {
        heading: "Building for the future",
        body: "As we grow, we are strengthening our agricultural practices, developing structured traceability practices from farm to finished product, and building consumer trust through transparent communication.",
      },
    ],
  },
];

export const journalFaqs = [
  {
    q: "Why did MOREVA choose moringa?",
    a: "Moringa stood out to us as a plant with a long history of use, versatility, and growing relevance in everyday nutrition and wellness, allowing us to connect our agricultural roots with people's daily lives.",
  },
  {
    q: "How does MOREVA harvest moringa leaves?",
    a: "Instead of breaking entire branches and processing them together, we selectively harvest the leaves themselves, avoiding the inclusion of stems and branches during harvesting.",
  },
  {
    q: "Why does MOREVA use a solar tunnel dryer?",
    a: "We use a solar tunnel dryer on the farm to dehydrate moringa leaves in a controlled drying environment rather than relying on open-air drying.",
  },
  {
    q: "How are the dried leaves milled?",
    a: "We use a stainless steel multi mill rather than a conventional pulverizer as part of our in-house processing and material handling.",
  },
  {
    q: "What stage is the MOREVA farm in for organic cultivation?",
    a: "Our farm is currently in its second year of organic conversion, so we cannot claim certified organic status at this stage. As part of our cultivation approach, we prepare our own natural farm inputs using naturally sourced ingredients.",
  },
  {
    q: "What is the difference between MOREVA powder and tablets?",
    a: "Moringa Powder is 100% dried, milled moringa leaf to stir into drinks or everyday meals. Super Moringa Tablets press moringa leaf powder with moringa gum and acacia gum so you can take one with water after meals without measuring or mixing.",
  },
];

export const getJournalArticle = (slug) =>
  journalArticles.find((a) => a.slug === slug);
