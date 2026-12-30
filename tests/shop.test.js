import assert from "node:assert/strict";
import test from "node:test";
import { site } from "../app/config/site.js";
import { products } from "../app/data/products.js";
import { addLine, cartDetails, restoreLines, setQuantity } from "../app/utils/cart.js";
import { defaultFilters, filterProducts } from "../app/utils/catalog.js";
import { searchProducts } from "../app/utils/search.js";
import { orderMessage, whatsappUrl } from "../app/utils/whatsapp.js";

test("every product has a unique ID, a price and images", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const p of products) assert(p.price > 0 && p.images.length > 0, p.id);
});

test("sets contain 3 to 5 covers", () => {
  for (const p of products.filter((p) => p.type === "set")) assert(p.covers.length >= 3 && p.covers.length <= 5, p.id);
});

test("search ignores capitals, spaces and hyphens", () => {
  const [first] = products;
  for (const query of [first.id, `  ${first.id.toLowerCase()}  `, first.id.replace("-", " ")]) {
    assert(searchProducts(products, query).includes(first), query);
  }
  assert.equal(searchProducts(products, "no-such-cover").length, 0);
});

test("filters and price sorting", () => {
  const sets = filterProducts(products, { ...defaultFilters, type: "set" });
  assert(sets.every((p) => p.type === "set"));
  const prices = filterProducts(products, { ...defaultFilters, sort: "price-asc" }).map((p) => p.price);
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
});

test("cart merges duplicates, limits quantity and totals correctly", () => {
  const [a] = products.filter((p) => p.type === "single" && p.inStock);
  let lines = addLine(addLine([], a.id, ["iPhone 15"]), a.id, [" iphone  15 "]);
  assert.equal(lines.length, 1);
  assert.equal(cartDetails(lines, products).total, a.price * 2);
  lines = setQuantity(lines, lines[0].key, 500);
  assert.equal(lines[0].quantity, 20);
  assert.deepEqual(restoreLines("damaged", products), []);
});

test("WhatsApp message and link", () => {
  assert.equal(orderMessage(cartDetails([], products)), null);
  const message = orderMessage(cartDetails(addLine([], products[0].id, ["A&B #1"]), products));
  assert(message.includes(products[0].id) && message.includes("A&B #1"));
  const url = new URL(whatsappUrl(site.whatsappNumber, message));
  assert.equal(url.pathname, `/${site.whatsappNumber}`);
  assert.equal(url.searchParams.get("text"), message);
});
