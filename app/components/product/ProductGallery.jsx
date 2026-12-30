import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="frame bg-white p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img key={images[active]} src={images[active]} alt={`${name}, view ${active + 1}`} width="340" height="500"
            className="mx-auto max-h-[70vh] w-full object-contain"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
        </AnimatePresence>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {images.map((src, i) => (
          <button key={src + i} type="button" onClick={() => setActive(i)} aria-label={`Show view ${i + 1}`} aria-pressed={i === active}
            className={`w-16 border-2 ${i === active ? "border-emerald-brand" : "border-transparent"}`}>
            <img src={src} alt="" className="aspect-[3/4] w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
