import { Link } from "react-router";
import { motion } from "motion/react";
import { formatPrice } from "../../utils/price";

export default function ProductCard({ product }) {
  const { id, name, price, images, description, models, type, covers, inStock } = product;

  return (
    <motion.article whileHover={{ y: -6 }} className="group flex flex-col border border-gold/50 bg-white p-3 shadow-sm">
      <div className="relative overflow-hidden">
        <img src={images[0]} alt={`${name}, sample artwork`} width="340" height="500" loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
        {type === "set" && (
          <span className="absolute right-2 top-2 bg-emerald-brand px-2 py-1 text-xs font-semibold text-ivory">Set of {covers.length}</span>
        )}
        {!inStock && <span className="absolute left-2 top-2 bg-night px-2 py-1 text-xs font-semibold text-ivory">Sold out</span>}
      </div>
      <p className="mt-3 text-xs tracking-widest">{id}</p>
      <h3 className="text-2xl">{name}</h3>
      <p className="mt-1 text-sm">{description}</p>
      <p className="mt-1 text-xs italic">{models}</p>
      <p className="mt-auto pt-3 text-lg font-semibold text-emerald-brand">{formatPrice(price)}</p>
      <div className="mt-3 grid gap-2">
        <Link to={`/product/${id}`} className="btn btn-outline">View Details</Link>
        {inStock ? (
          // The phone model is needed first, so this opens the product page at that box.
          <Link to={`/product/${id}#add`} className="btn btn-primary">Add to Cart</Link>
        ) : (
          <button type="button" className="btn btn-primary" disabled>Sold out</button>
        )}
      </div>
    </motion.article>
  );
}
