// Filtering and sorting rules, kept apart from the screens.
export const defaultFilters = { category: "", type: "", maxPrice: "", available: "", sort: "featured" };

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  newest: (a, b) => b.added.localeCompare(a.added),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export function filterProducts(products, { category, type, maxPrice, available, sort }) {
  return products
    .filter((p) => !category || p.collections.includes(category))
    .filter((p) => !type || p.type === type)
    .filter((p) => !maxPrice || p.price <= Number(maxPrice))
    .filter((p) => !available || p.inStock)
    .sort(sorters[sort] ?? sorters.featured);
}

// Products sharing the most collections come first.
export function relatedProducts(products, product, limit = 4) {
  const shared = (p) => p.collections.filter((c) => product.collections.includes(c)).length;
  return products
    .filter((p) => p.id !== product.id && shared(p) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}
