import { collections } from "../data/collections.js";

// Ignores capital letters, hyphens and extra spaces.
const normalize = (text) => text.toLowerCase().replace(/[-\s]+/g, " ").trim();

function searchableText(product) {
  const categories = collections.filter((c) => product.collections.includes(c.slug)).map((c) => c.name);
  const covers = (product.covers ?? []).flatMap((c) => [c.name, c.note]);
  return normalize([
    product.id,
    product.id.replace("-", ""),
    product.name,
    product.description,
    product.type === "set" ? "set bundle" : "single",
    ...(product.keywords ?? []),
    ...categories,
    ...covers,
  ].join(" "));
}

// Every word typed must appear somewhere in the product.
export function searchProducts(products, query = "") {
  const words = normalize(query).split(" ").filter(Boolean);
  return products.filter((product) => {
    const text = searchableText(product);
    return words.every((word) => text.includes(word));
  });
}
