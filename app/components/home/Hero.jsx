import { Link } from "react-router";
import { motion } from "motion/react";

const covers = [
  { image: "floral", tilt: -9 },
  { image: "vintage", tilt: 0 },
  { image: "scrapbook", tilt: 9 },
];

export default function Hero() {
  return (
    <section className="paper px-4 py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center lg:text-left">
          <p className="font-serif text-xl italic text-emerald-brand">No two pieces are the same</p>
          <h1 className="mt-2 text-5xl leading-tight sm:text-6xl">Covers made by hand, made for you</h1>
          <p className="mx-auto mt-4 max-w-md lg:mx-0">
            Layered paper, florals and your own memories, arranged one cover at a time.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link to="/shop" className="btn btn-primary">Explore Collection</Link>
            <Link to="/customize" className="btn btn-outline">Create Your Own Cover</Link>
          </div>
        </motion.div>
        <div className="flex justify-center px-3" aria-hidden="true">
          {covers.map(({ image, tilt }, i) => (
            <motion.img
              key={image}
              src={`/images/products/${image}.svg`}
              alt=""
              className={`frame -mx-3 w-1/3 max-w-48 bg-ivory p-2 shadow-lg ${i === 1 ? "z-10" : "mt-8"}`}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: tilt }}
              transition={{ delay: 0.2 + i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
