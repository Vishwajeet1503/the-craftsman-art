// Cart rules. A saved line holds only: id, phone models and quantity.
// Names and prices always come from the catalogue, so an old cart cannot show an old price.
export const MAX_QUANTITY = 20;

const clean = (model) => model.trim().replace(/\s+/g, " ");
export const lineKey = (id, models) => [id, ...models.map((m) => clean(m).toLowerCase())].join("|");
const clamp = (n) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(n) || 1));

// The same product for the same phone(s) becomes one line.
export function addLine(lines, id, models, quantity = 1) {
  const key = lineKey(id, models);
  if (lines.some((l) => l.key === key)) {
    return lines.map((l) => (l.key === key ? { ...l, quantity: clamp(l.quantity + quantity) } : l));
  }
  return [...lines, { key, id, models: models.map(clean), quantity: clamp(quantity) }];
}

export const setQuantity = (lines, key, quantity) =>
  lines.map((l) => (l.key === key ? { ...l, quantity: clamp(quantity) } : l));

export const removeLine = (lines, key) => lines.filter((l) => l.key !== key);

// Rebuilds saved data safely: drops removed, sold-out or damaged entries.
export function restoreLines(saved, products) {
  if (!Array.isArray(saved)) return [];
  return saved.reduce((lines, line) => {
    const product = products.find((p) => p.id === line?.id);
    const needed = product?.type === "set" ? product.covers.length : 1;
    const valid = product?.inStock && Array.isArray(line.models) && line.models.length === needed &&
      line.models.every((m) => typeof m === "string" && m.trim());
    return valid ? addLine(lines, line.id, line.models, line.quantity) : lines;
  }, []);
}

export function cartDetails(lines, products) {
  const items = lines.map((line) => {
    const product = products.find((p) => p.id === line.id);
    return { ...line, product, subtotal: product.price * line.quantity };
  });
  return {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    total: items.reduce((sum, i) => sum + i.subtotal, 0),
  };
}
