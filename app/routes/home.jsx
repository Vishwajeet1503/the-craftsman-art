import { MotionConfig, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { site } from "../config/site";

export function meta() {
  return [
    { title: `${site.name} | ${site.tagline}` },
    { name: "description", content: `${site.tagline} by ${site.name}.` },
  ];
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen items-center justify-center bg-night p-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <img src="/images/brand/logo.png" alt={`${site.name} logo`} className="mx-auto w-48" />
          <h1 className="mt-4 text-4xl text-gold">{site.name}</h1>
          <p className="mt-2 flex items-center justify-center gap-2 text-ivory">
            <Sparkles size={16} aria-hidden="true" /> {site.tagline}
          </p>
        </motion.div>
      </main>
    </MotionConfig>
  );
}
