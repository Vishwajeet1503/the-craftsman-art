import { useState } from "react";
import { Link, useParams } from "react-router";
import ProductGallery from "../components/product/ProductGallery";
import ProductGrid from "../components/product/ProductGrid";
import QuantitySelector from "../components/product/QuantitySelector";
import EmptyState from "../components/ui/EmptyState";
import { site } from "../config/site";
import { getProduct, products } from "../data/products";
import { relatedProducts } from "../utils/catalog";
import { formatPrice } from "../utils/price";

export function meta({ params }) {
  const product = getProduct(params.id);
  if (!product) return [{ title: `Product not found | ${site.name}` }];
  return [
    { title: `${product.name} | ${site.name}` },
    { name: "description", content: product.description },
  ];
}

function Details({ product }) {
  const [quantity, setQuantity] = useState(1);
  const isSet = product.type === "set";
  const facts = [
    ["Product ID", product.id],
    ["Type", isSet ? `Set of ${product.covers.length} covers` : "Individual cover"],
    ["Phone models", product.models],
    ["Availability", product.inStock ? "In stock" : "Sold out"],
    ["Customization", product.customizable ? "Available" : "Not available"],
  ];
  const related = relatedProducts(products, product);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/shop" className="text-sm underline">Back to Shop</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <h1 className="text-5xl">{product.name}</h1>
          <p className="mt-3 text-2xl font-semibold text-emerald-brand">
            {formatPrice(product.price)}
            {isSet && <span className="text-sm font-normal text-ink"> for all {product.covers.length} covers</span>}
          </p>
          <p className="mt-4">{product.description}</p>
          <dl className="mt-6 divide-y divide-gold/40 border-y border-gold/40 text-sm">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-2">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            {/* The cart is built in Phase 6. */}
            <button type="button" className="btn btn-primary" disabled>Add to Cart (soon)</button>
          </div>
        </div>
      </div>

      {isSet && (
        <section className="mt-16">
          <h2 className="text-3xl">What is in this set</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {product.covers.map((cover, i) => (
              <li key={cover.name} className="border border-gold/50 bg-white p-3">
                <img src={cover.image} alt={cover.name} loading="lazy" width="340" height="500" className="w-full" />
                <h3 className="mt-2 text-xl">{i + 1}. {cover.name}</h3>
                <p className="text-sm">{cover.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-3xl">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}

export default function Product() {
  const product = getProduct(useParams().id);
  if (!product) {
    return (
      <div className="px-4 py-20">
        <EmptyState title="Product not found" message="This item may have been removed.">
          <Link to="/shop" className="btn btn-primary">Visit the Shop</Link>
        </EmptyState>
      </div>
    );
  }
  // The key resets the gallery and quantity when you open a related product.
  return <Details key={product.id} product={product} />;
}
