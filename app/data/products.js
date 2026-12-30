// SAMPLE products with placeholder prices. Replace with your real items.
// id: unique. type: "single" or "set". collections: slugs from collections.js.
// keywords: optional extra search words.
// images: the first one is the main photo. added: used for "Newest".
const art = (name) => `/images/products/${name}.svg`;
const anyModel = "Made for any phone model";

const single = (id, name, price, theme, added, description, extra = {}) => ({
  id, name, price, added, description,
  type: "single",
  images: [art(theme), art(`${theme}-detail`)],
  collections: [theme],
  models: anyModel,
  inStock: true,
  customizable: true,
  featured: false,
  ...extra,
});

const set = (id, name, price, added, description, covers, extra = {}) => ({
  id, name, price, added, description,
  type: "set",
  covers: covers.map(([coverName, theme, note]) => ({ name: coverName, image: art(theme), note })),
  images: covers.map(([, theme]) => art(theme)),
  collections: [...new Set(covers.map(([, theme]) => theme))],
  models: anyModel,
  inStock: true,
  customizable: true,
  featured: false,
  ...extra,
});

export const products = [
  single("CASE-001", "Vintage Letters Cover", 299, "vintage", "2026-10-02", "Old-paper layers with a wax-seal accent.", { keywords: ["retro", "letters", "stamp"], featured: true }),
  single("CASE-002", "Lavender Bloom Cover", 349, "floral", "2026-11-05", "Soft florals in lilac and rose.", { keywords: ["flower", "purple", "botanical"], featured: true }),
  single("CASE-003", "Quiet Leaf Cover", 279, "minimal", "2026-11-20", "A single botanical line on warm cream.", { keywords: ["leaf", "simple", "botanical"], featured: true }),
  single("CASE-004", "Torn Page Cover", 329, "scrapbook", "2026-12-08", "Torn paper, tape and a pressed bloom.", { keywords: ["collage", "journal"] }),
  single("CASE-005", "Wax Seal Edition", 449, "vintage", "2026-12-18", "A small-run vintage design.", { keywords: ["retro", "seal"], collections: ["vintage", "limited-edition"], inStock: false }),
  set("SET-001", "Memory Journal Set", 799, "2026-12-01", "Three scrapbook-style covers, each one different.", [
    ["Journal Page", "scrapbook", "Torn kraft paper with a taped note."],
    ["Pressed Petals", "floral", "Lilac and rose flowers."],
    ["Postcard", "vintage", "A photo frame and seal."],
  ], { featured: true }),
  set("SET-002", "Calm Garden Set", 999, "2026-12-22", "Four gentle botanical covers.", [
    ["Single Stem", "minimal", "One leafy line."],
    ["Violet Field", "floral", "Scattered blooms."],
    ["Stem and Sun", "minimal", "A warm circle and leaves."],
    ["Garden Notes", "scrapbook", "Paper layers with a flower."],
  ]),
];

export const getProduct = (id) => products.find((p) => p.id === id);
