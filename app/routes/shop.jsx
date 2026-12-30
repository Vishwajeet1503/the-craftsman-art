import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import FilterSidebar from "../components/product/FilterSidebar";
import ProductGrid from "../components/product/ProductGrid";
import SearchBar from "../components/search/SearchBar";
import EmptyState from "../components/ui/EmptyState";
import { site } from "../config/site";
import { products } from "../data/products";
import { defaultFilters, filterProducts } from "../utils/catalog";
import { searchProducts } from "../utils/search";

export function meta() {
  return [
    { title: `Shop | ${site.name}` },
    { name: "description", content: "Browse handmade phone covers and sets of 3 to 5." },
  ];
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  // The page is pre-built without filters, so apply the address-bar ones after loading.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const filters = { ...defaultFilters, ...(ready ? Object.fromEntries(params) : {}) };
  const query = filters.q ?? "";
  const results = filterProducts(searchProducts(products, query), filters);

  // Filters live in the address bar, so a filtered view can be shared.
  const change = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== defaultFilters[key]) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const clear = () => setParams({}, { replace: true, preventScrollReset: true });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-5xl">Shop</h1>
      <div className="mt-5 max-w-xl"><SearchBar value={query} onChange={(v) => change("q", v)} /></div>
      <p className="mt-3 text-sm" aria-live="polite">{results.length} {results.length === 1 ? "item" : "items"}</p>
      {/* Filters sit above the products, leaving room for four cards in a row. */}
      <div className="mt-6 space-y-8">
        <aside aria-label="Filters"><FilterSidebar filters={filters} onChange={change} onClear={clear} /></aside>
        <h2 className="sr-only">Products</h2>
        {results.length ? (
          <ProductGrid products={results} columns="sm:grid-cols-2 md:grid-cols-4" />
        ) : (
          <EmptyState title="Nothing matches yet" message={query.trim() ? `No covers found for "${query.trim()}". Try another word or remove a filter.` : "Try removing a filter."}>
            <button type="button" className="btn btn-primary" onClick={clear}>Clear search and filters</button>
          </EmptyState>
        )}
      </div>
    </div>
  );
}
