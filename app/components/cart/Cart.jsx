import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/price";
import EmptyState from "../ui/EmptyState";
import CartItem from "./CartItem";

// Used by both the slide-in panel and the cart page.
export default function Cart() {
  const { items, total, ready, closeCart } = useCart();

  if (!ready) return <p className="py-8 text-center">Loading your cart…</p>;
  if (!items.length) {
    return (
      <EmptyState title="Your cart is empty" message="Find a cover you love.">
        <Link to="/shop" onClick={closeCart} className="btn btn-primary">Explore Collection</Link>
      </EmptyState>
    );
  }
  return (
    <>
      <ul>
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.li key={item.key} layout exit={{ opacity: 0, x: 60 }}>
              <CartItem item={item} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="mt-4 flex justify-between text-xl font-semibold" aria-live="polite">
        <span>Total</span><span>{formatPrice(total)}</span>
      </p>
      {/* WhatsApp checkout is built in Phase 7. */}
      <button type="button" className="btn btn-primary mt-4 w-full" disabled>Place Order on WhatsApp (soon)</button>
    </>
  );
}
