import { collections } from "../../data/collections";

function Select({ label, value, onChange, options }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <select className="mt-1 block min-h-11 w-full rounded-sm border border-gold bg-white px-2 font-normal" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([optionValue, text]) => <option key={optionValue} value={optionValue}>{text}</option>)}
      </select>
    </label>
  );
}

export default function FilterSidebar({ filters, onChange, onClear }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <Select label="Category" value={filters.category} onChange={(v) => onChange("category", v)}
        options={[["", "All categories"], ...collections.map((c) => [c.slug, c.name])]} />
      <Select label="Type" value={filters.type} onChange={(v) => onChange("type", v)}
        options={[["", "Covers and sets"], ["single", "Individual covers"], ["set", "Sets and bundles"]]} />
      <Select label="Price" value={filters.maxPrice} onChange={(v) => onChange("maxPrice", v)}
        options={[["", "Any price"], ["300", "Up to ₹300"], ["500", "Up to ₹500"], ["1000", "Up to ₹1,000"]]} />
      <Select label="Availability" value={filters.available} onChange={(v) => onChange("available", v)}
        options={[["", "All items"], ["yes", "In stock only"]]} />
      <Select label="Sort by" value={filters.sort} onChange={(v) => onChange("sort", v)}
        options={[["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"]]} />
      <button type="button" className="btn btn-outline self-end" onClick={onClear}>Clear filters</button>
    </div>
  );
}
