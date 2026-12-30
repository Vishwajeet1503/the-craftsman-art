import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ value, onChange, max = 20 }) {
  return (
    <div className="inline-flex items-center border border-gold bg-white">
      <button type="button" className="p-3 disabled:opacity-30" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={16} /></button>
      <span className="w-10 text-center" aria-live="polite">{value}</span>
      <button type="button" className="p-3 disabled:opacity-30" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={16} /></button>
    </div>
  );
}
