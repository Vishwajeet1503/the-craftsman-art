import { Link } from "react-router";
import Section from "../components/ui/Section";
import { site } from "../config/site";

export function meta() {
  return [{ title: `About Us | ${site.name}` }, { name: "description", content: site.story }];
}

const steps = [
  ["Choose or imagine", "Pick a cover from the shop, or describe your own idea."],
  ["Message us", "Send your order or request to us on WhatsApp."],
  ["Made by hand", "We confirm the details with you, then craft your piece."],
];

export default function About() {
  return (
    <>
      <div className="paper px-4 py-14 text-center">
        <img src="/images/brand/logo.png" alt="" width="128" height="128" className="mx-auto w-32 rounded-full" />
        <h1 className="mt-4 text-5xl">About Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">{site.story}</p>
      </div>
      <Section title="How it works">
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="frame p-6 text-center">
              <span className="font-serif text-4xl text-emerald-brand">{i + 1}</span>
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-sm">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center"><Link to="/shop" className="btn btn-primary">Explore Collection</Link></p>
      </Section>
    </>
  );
}
