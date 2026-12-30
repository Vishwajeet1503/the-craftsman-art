import CollectionCards from "../components/home/CollectionCards";
import { site } from "../config/site";

export function meta() {
  return [
    { title: `Collections | ${site.name}` },
    { name: "description", content: "Explore our handmade phone cover collections." },
  ];
}

export default function Collections() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-8 text-5xl">Collections</h1>
      <CollectionCards />
    </div>
  );
}
