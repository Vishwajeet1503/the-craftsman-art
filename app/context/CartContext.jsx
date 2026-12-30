import { createContext, useContext, useEffect, useState } from "react";
import { products } from "../data/products";
import * as cart from "../utils/cart";

const STORAGE_KEY = "tca-cart";
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// Storage can be blocked (some private windows), so every access is guarded.
function load() {
  try {
    return cart.restoreLines(JSON.parse(localStorage.getItem(STORAGE_KEY)), products);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // Load after the first render, so it matches the pre-built page.
  useEffect(() => {
    setLines(load());
    setReady(true);
    const sync = (e) => e.key === STORAGE_KEY && setLines(load()); // other tabs
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  // Each change is applied to the saved copy, then stored.
  const update = (change) =>
    setLines((current) => {
      const next = change(current);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // The cart still works until the page is closed.
      }
      return next;
    });

  const value = {
    ...cart.cartDetails(lines, products),
    ready,
    isOpen,
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
    add: (id, models, quantity) => {
      update((l) => cart.addLine(l, id, models, quantity));
      setOpen(true);
    },
    setQuantity: (key, quantity) => update((l) => cart.setQuantity(l, key, quantity)),
    remove: (key) => update((l) => cart.removeLine(l, key)),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
