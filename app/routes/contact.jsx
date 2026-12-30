import { AtSign, MessageCircle, Phone } from "lucide-react";
import { site } from "../config/site";

export function meta() {
  return [{ title: `Contact | ${site.name}` }, { name: "description", content: `Contact ${site.name} on WhatsApp or Instagram.` }];
}

const ways = [
  [MessageCircle, "WhatsApp", "Chat with us about orders", `https://wa.me/${site.whatsappNumber}`],
  [AtSign, "Instagram", "See our latest pieces", site.instagramUrl],
  [Phone, "Phone", site.phoneDisplay, `tel:+${site.whatsappNumber}`],
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-center">
      <h1 className="text-5xl">Contact</h1>
      <p className="mt-3">We would love to hear your idea.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {ways.map(([Icon, title, text, href]) => (
          <li key={title}>
            <a href={href} {...(href.startsWith("https") && { target: "_blank", rel: "noreferrer" })}
              className="frame block h-full bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">
              <Icon className="mx-auto text-emerald-brand" size={32} aria-hidden="true" />
              <span className="mt-3 block font-serif text-2xl">{title}</span>
              <span className="text-sm">{text}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
