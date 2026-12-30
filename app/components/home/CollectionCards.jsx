import { Link } from "react-router";
import { collections } from "../../data/collections";

export default function CollectionCards() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {collections.map(({ slug, name, note, image }) => (
        <Link key={slug} to={`/collections/${slug}`} className="group relative block aspect-[3/4] overflow-hidden">
          <img src={image} alt="" width="340" height="500" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-x-0 bottom-0 bg-emerald-brand/95 p-3 text-ivory">
            <span className="block font-serif text-xl">{name}</span>
            <span className="hidden text-xs sm:block">{note}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
