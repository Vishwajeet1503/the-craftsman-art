import ProductCard from "./ProductCard";

export default function ProductGrid({ products, columns = "sm:grid-cols-2 md:grid-cols-4" }) {
  return (
    <div className={`grid content-start gap-4 ${columns}`}>
      {products.map((product, i) => (
        // Cards appear one after another.
        <div key={product.id} className="rise grid" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
