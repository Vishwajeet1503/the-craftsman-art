import { motion } from "motion/react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, columns = "sm:grid-cols-2 lg:grid-cols-4" }) {
  return (
    <div className={`grid content-start gap-6 ${columns}`}>
      {products.map((product, i) => (
        <motion.div key={product.id} className="grid" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
