// A labelled input, text area or list, with its error message.
export default function Field({ label, name, error, optional, as: Tag = "input", ...props }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label} {optional && <span className="font-normal">(optional)</span>}
      </label>
      <Tag id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined}
        className="mt-1 block min-h-11 w-full rounded-sm border border-gold bg-white px-3 py-2 text-base" {...props} />
      {error && <p id={`${name}-error`} className="mt-1 text-sm font-semibold text-red-800">{error}</p>}
    </div>
  );
}
