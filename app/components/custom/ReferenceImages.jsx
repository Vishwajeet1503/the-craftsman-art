import { useEffect, useState } from "react";
import { X } from "lucide-react";

const MAX_IMAGES = 5;

// Images are only previewed in the browser. Nothing is uploaded anywhere.
export default function ReferenceImages({ files, onChange }) {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(URL.revokeObjectURL);
  }, [files]);

  const add = (event) => {
    const picked = [...event.target.files].filter((f) => f.type.startsWith("image/"));
    onChange([...files, ...picked].slice(0, MAX_IMAGES));
    event.target.value = ""; // allows choosing the same file again
  };

  return (
    <div>
      <label htmlFor="images" className="text-sm font-semibold">Reference images <span className="font-normal">(optional, up to {MAX_IMAGES})</span></label>
      <input id="images" type="file" accept="image/*" multiple onChange={add} disabled={files.length >= MAX_IMAGES}
        className="mt-1 block w-full text-sm file:mr-3 file:min-h-11 file:rounded-sm file:border file:border-gold file:bg-white file:px-4" />
      <p className="mt-2 text-sm">WhatsApp links cannot carry pictures. <strong>Please attach these images yourself in the chat.</strong></p>
      <ul className="mt-2 flex flex-wrap gap-3">
        {previews.map((url, i) => (
          <li key={url} className="relative">
            <img src={url} alt={files[i]?.name ?? ""} className="size-24 border border-gold object-cover" />
            <button type="button" aria-label={`Remove image ${i + 1}`} onClick={() => onChange(files.filter((_, j) => j !== i))}
              className="absolute -right-2 -top-2 rounded-full bg-night p-1.5 text-ivory"><X size={14} /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}
