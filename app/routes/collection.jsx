import { Link, useParams } from "react-router";
import ProductGrid from "../components/product/ProductGrid";
import EmptyState from "../components/ui/EmptyState";
import { site } from "../config/site";
import { collections } from "../data/collections";
import { products } from "../data/products";

const find = (slug) => collections.find((c) => c.slug === slug);

export function meta({ params }) {
  const collection = find(params.slug);
  return [
    { title: `${collection?.name ?? "Collection not found"} | ${site.name}` },
    { name: "description", content: collection?.note ?? "" },
  ];
}

export default function Collection() {
  const collection = find(useParams().slug);
  const items = products.filter((p) => p.collections.includes(collection?.slug));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/collections" className="text-sm underline">All collections</Link>
      <h1 className="mt-4 text-5xl">{collection?.name ?? "Collection not found"}</h1>
      <p className="mt-2 mb-8">{collection?.note}</p>
      <h2 className="sr-only">Products</h2>
      {items.length ? (
        <ProductGrid key={collection.slug} products={items} />
      ) : (
        <EmptyState title="Made just for you" message="There are no ready pieces here yet. Tell us what you would like.">
          <Link to="/customize" className="btn btn-primary">Create Your Own Cover</Link>
        </EmptyState>
      )}
    </div>
  );
}
