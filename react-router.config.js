import { collections } from "./app/data/collections.js";
import { products } from "./app/data/products.js";

export default {
  // No server: every page is generated as a static file at build time.
  ssr: false,
  prerender: [
    "/",
    "/shop",
    "/cart",
    "/about",
    "/contact",
    "/customize",
    "/collections",
    ...collections.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/product/${p.id}`),
  ],
};
