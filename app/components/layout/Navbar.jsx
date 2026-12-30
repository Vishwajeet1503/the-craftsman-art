import { useState } from "react";
import { Link, NavLink } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { site } from "../../config/site";
import { useCart } from "../../context/CartContext";
import { navLinks } from "../../config/navigation";

const linkClass = ({ isActive }) =>
  `block py-3 text-sm hover:text-gold lg:py-1 ${isActive ? "text-gold" : "text-ivory"}`;

export default function Navbar() {
  const { count, openCart } = useCart();
  const [open, setOpen] = useState(false);
  const links = navLinks.map(({ to, label }) => (
    <li key={to}>
      <NavLink to={to} className={linkClass} onClick={() => setOpen(false)}>{label}</NavLink>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-gold/40 bg-night">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/images/brand/logo.png" alt="" width="48" height="48" className="size-10 sm:size-12" />
          <span className="whitespace-nowrap font-serif text-[0.95rem] text-gold min-[375px]:text-lg sm:text-xl">{site.name}</span>
        </Link>
        <ul className="hidden gap-5 lg:flex">{links}</ul>
        <div className="flex items-center">
          <Link to="/shop#search" aria-label="Search" className="p-2 text-ivory" onClick={() => setOpen(false)}>
            <Search size={22} />
          </Link>
          <button type="button" aria-label={`Cart, ${count} items`} className="relative p-2 text-ivory" onClick={() => { setOpen(false); openCart(); }}>
            <ShoppingBag size={22} />
            <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute right-0 top-0 rounded-full bg-gold px-1.5 text-xs font-semibold text-ink">{count}</motion.span>
          </button>
          <button type="button" className="p-2 text-ivory lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="overflow-hidden px-4 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
