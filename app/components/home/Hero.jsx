import { Link } from "react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const covers = [
  { image: "floral", tilt: -9 },
  { image: "vintage", tilt: 0 },
  { image: "scrapbook", tilt: 9 },
];

export default function Hero() {
  // Gentle parallax: the covers drift a little as the page scrolls.
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 40]);

  return (
    <section className="paper px-4 py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="rise text-center lg:text-left">
          <p className="font-serif text-xl italic text-emerald-brand">No two pieces are the same</p>
          <h1 className="mt-2 text-5xl leading-tight sm:text-6xl">Covers made by hand, made for you</h1>
          <p className="mx-auto mt-4 max-w-md lg:mx-0">
            Layered paper, florals and your own memories, arranged one cover at a time.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link to="/shop" className="btn btn-primary">Explore Collection</Link>
            <Link to="/customize" className="btn btn-outline">Create Your Own Cover</Link>
          </div>
        </div>
        <motion.div style={{ y: drift }} className="flex justify-center px-3" aria-hidden="true">
          {covers.map(({ image, tilt }, i) => (
            <img
              key={image}
              src={`/images/products/${image}.svg`}
              alt=""
              width="340"
              height="500"
              className={`rise frame -mx-3 w-1/3 max-w-48 bg-ivory p-2 shadow-lg ${i === 1 ? "z-10" : "mt-8"}`}
              style={{ rotate: `${tilt}deg`, animationDelay: `${200 + i * 150}ms` }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
