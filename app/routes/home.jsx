import { Link } from "react-router";
import { Gem, Hand, Heart, Palette, PenLine } from "lucide-react";
import CollectionCards from "../components/home/CollectionCards";
import Hero from "../components/home/Hero";
import ProductGrid from "../components/product/ProductGrid";
import Section from "../components/ui/Section";
import { site } from "../config/site";
import { products } from "../data/products";

const reasons = [
  [Hand, "Handmade with creativity"],
  [Heart, "Personalized designs"],
  [Palette, "Unique artistic concepts"],
  [Gem, "Attention to detail"],
  [PenLine, "Customization available"],
];

export function meta() {
  return [
    { title: `${site.name} | ${site.tagline}` },
    { name: "description", content: `${site.tagline} by ${site.name}. No two pieces are the same.` },
  ];
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section title="Featured Covers" intro="Sample products and prices, shown until your own are added.">
        <ProductGrid products={products.filter((p) => p.featured)} />
      </Section>
      <Section title="Shop by Collection" className="paper">
        <CollectionCards />
      </Section>
      <Section title="Why Choose Us">
        <ul className="grid grid-cols-2 gap-6 text-center lg:grid-cols-5">
          {reasons.map(([Icon, text]) => (
            <li key={text}>
              <Icon className="mx-auto mb-3 text-emerald-brand" size={30} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Your story, on your cover" intro="Share your photos, colours and words, and we will craft it by hand." className="bg-emerald-brand text-ivory">
        <p className="text-center"><Link to="/customize" className="btn btn-gold">Design Your Own Cover</Link></p>
      </Section>
      <Section title="From Our Customers">
        <p className="frame mx-auto max-w-md p-8 text-center">No reviews yet. Real customer words will appear here.</p>
      </Section>
    </>
  );
}
