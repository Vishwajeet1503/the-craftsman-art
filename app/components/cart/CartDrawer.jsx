import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import Cart from "./Cart";

// A native <dialog> keeps keyboard focus inside and closes with Esc.
function Panel() {
  const { closeCart } = useCart();
  const dialog = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      opener?.focus?.();
    };
  }, []);

  return (
    <dialog ref={dialog} aria-label="Shopping cart" className="drawer"
      onCancel={(e) => { e.preventDefault(); closeCart(); }}
      onClick={(e) => e.target === dialog.current && closeCart()}>
      <motion.div className="ml-auto flex h-full w-full max-w-md flex-col bg-ivory"
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.25 }}>
        <div className="flex items-center justify-between border-b border-gold px-4 py-2">
          <h2 className="text-3xl">Your Cart</h2>
          <button type="button" aria-label="Close cart" onClick={closeCart} className="p-3"><X /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4"><Cart /></div>
      </motion.div>
    </dialog>
  );
}

export default function CartDrawer() {
  const { isOpen } = useCart();
  return <AnimatePresence>{isOpen && <Panel />}</AnimatePresence>;
}
