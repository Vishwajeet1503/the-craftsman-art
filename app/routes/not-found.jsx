import { Link } from "react-router";
import { site } from "../config/site";

export function meta() {
  return [{ title: `Page not found | ${site.name}` }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <section className="paper flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <p>This page may have moved.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}
