import { Link, useLocation } from "react-router";
import { site } from "../config/site";

export function meta() {
  return [{ title: `Coming soon | ${site.name}` }];
}

// Temporary page for sections built in later phases.
export default function ComingSoon() {
  const { pathname } = useLocation();
  return (
    <section className="paper flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <h1 className="text-4xl">Coming soon</h1>
      <p>The page <code className="break-all">{pathname}</code> is still being crafted.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}
