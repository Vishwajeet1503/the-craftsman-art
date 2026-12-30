import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { useCart } from "../../context/CartContext";
import { MAX_QUANTITY } from "../../utils/cart";
import QuantitySelector from "./QuantitySelector";

export default function AddToCartForm({ product }) {
  const { add, ready } = useCart();
  const isSet = product.type === "set";
  const count = isSet ? product.covers.length : 1;
  const [quantity, setQuantity] = useState(1);
  const [models, setModels] = useState(() => Array(count).fill(""));
  const [sameForAll, setSameForAll] = useState(true);
  const [error, setError] = useState("");
  const first = useRef(null);
  const { hash } = useLocation();

  // "Add to Cart" on a product card lands here, ready to type.
  useEffect(() => {
    if (hash === "#add") first.current?.focus();
  }, [hash]);

  if (!product.inStock) return <p className="mt-6 font-semibold">Sold out. Contact us if you would like something similar.</p>;

  const fields = isSet && !sameForAll ? product.covers.map((c) => `Phone model for ${c.name}`) : ["Your phone model"];

  const submit = (event) => {
    event.preventDefault();
    const chosen = models.map((m, i) => (sameForAll ? models[0] : m));
    if (chosen.some((m) => !m.trim())) return setError("Please enter the phone model.");
    setError("");
    add(product.id, chosen, quantity);
  };

  return (
    <form onSubmit={submit} className="mt-6 space-y-3" noValidate>
      {isSet && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-5 accent-emerald-brand" checked={sameForAll} onChange={(e) => setSameForAll(e.target.checked)} />
          Same phone for all {count} covers
        </label>
      )}
      {fields.map((label, i) => (
        <label key={label} className="block text-sm font-semibold">
          {label}
          <input ref={i === 0 ? first : null} value={models[i]} maxLength={50} placeholder="e.g. iPhone 15, Redmi Note 13"
            aria-invalid={Boolean(error) && !models[i].trim()}
            onChange={(e) => setModels(models.map((m, j) => (j === i ? e.target.value : m)))}
            className="mt-1 block min-h-11 w-full rounded-sm border border-gold bg-white px-3 text-base font-normal" />
        </label>
      ))}
      {error && <p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <QuantitySelector value={quantity} max={MAX_QUANTITY} onChange={setQuantity} />
        <button type="submit" className="btn btn-primary" disabled={!ready}>Add to Cart</button>
      </div>
    </form>
  );
}
