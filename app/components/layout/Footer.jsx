import { Link } from "react-router";
import { site } from "../../config/site";
import { navLinks } from "../../config/navigation";

export default function Footer() {
  return (
    <footer className="bg-night px-4 py-12 text-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
        <div>
          <img src="/images/brand/logo.png" alt={`${site.name} logo`} width="96" height="96" />
          <p className="mt-3 text-sm">{site.story}</p>
        </div>
        <div>
          <h2 className="text-2xl text-gold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map(({ to, label }) => (
              <li key={to}><Link to={to} className="hover:text-gold">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl text-gold">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-gold" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp us</a></li>
            <li><a className="hover:text-gold" href={site.instagramUrl} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="hover:text-gold" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-10 text-center text-xs">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
