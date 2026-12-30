import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  const input = useRef(null);
  const [text, setText] = useState(value);
  const { hash, key } = useLocation();

  // Follow the address bar, for shared links and "Clear filters".
  // Never while typing: the address bar lags a moment and would scramble letters.
  useEffect(() => {
    if (document.activeElement !== input.current) setText(value);
  }, [value]);

  // The search icon in the top bar links to #search.
  useEffect(() => {
    if (hash === "#search") input.current.focus();
  }, [hash, key]);

  const update = (next) => {
    setText(next);
    onChange(next);
  };

  return (
    <form role="search" className="relative" onSubmit={(e) => { e.preventDefault(); input.current.blur(); }}>
      <Search size={18} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2" />
      <input ref={input} type="text" inputMode="search" enterKeyHint="search" value={text} onChange={(e) => update(e.target.value)}
        aria-label="Search covers" placeholder="Search by name, ID or theme"
        className="min-h-12 w-full rounded-sm border border-gold bg-white pl-10 pr-12 text-base" />
      {text && (
        <button type="button" aria-label="Clear search" className="absolute right-0 top-0 flex size-12 items-center justify-center"
          onClick={() => { update(""); input.current.focus(); }}>
          <X size={18} />
        </button>
      )}
    </form>
  );
}
