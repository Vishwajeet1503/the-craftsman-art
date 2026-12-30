import { Link } from "react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { MAX_QUANTITY } from "../../utils/cart";
import { formatPrice } from "../../utils/price";
import QuantitySelector from "../product/QuantitySelector";

export default function CartItem({ item }) {
  const { setQuantity, remove, closeCart } = useCart();
  const { key, product, models, quantity, subtotal } = item;
  const isSet = product.type === "set";

  return (
    <div className="flex gap-3 border-b border-gold/40 py-4">
      <img src={product.images[0]} alt="" className="h-28 w-20 shrink-0 object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/product/${product.id}`} onClick={closeCart} className="font-serif text-xl font-semibold leading-tight">{product.name}</Link>
          <button type="button" aria-label={`Remove ${product.name}`} onClick={() => remove(key)} className="-mr-2 -mt-2 p-2"><Trash2 size={18} /></button>
        </div>
        <p className="text-xs">{product.id} · {isSet ? `Set of ${product.covers.length} covers` : "Individual cover"}</p>
        {isSet ? (
          <ul className="text-xs">
            {product.covers.map((c, i) => <li key={c.name} className="break-words">{c.name}: {models[i]}</li>)}
          </ul>
        ) : (
          <p className="break-words text-xs">Phone: {models[0]}</p>
        )}
        <p className="mt-1 text-sm">{formatPrice(product.price)} each</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <QuantitySelector value={quantity} max={MAX_QUANTITY} onChange={(q) => setQuantity(key, q)} />
          <p className="font-semibold text-emerald-brand">{formatPrice(subtotal)}</p>
        </div>
      </div>
    </div>
  );
}
